/**
 * Derlenmiş çıktı üzerinde statik denetim:
 *   · kırık iç bağlantı var mı
 *   · sayfa ağırlıkları bütçeyi aşıyor mu
 *   · başlık/açıklama/canonical eksiği
 *   · yinelenen id, alt metni olmayan görsel
 *   · sitemap gerçekten var olan sayfaları gösteriyor mu
 */
import { readdir, readFile, stat } from 'node:fs/promises';
import { resolve, dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = resolve(ROOT, 'dist');

const BUDGET = {
  // Aktarılan asıl boyutlar (gzip). Sınırlar ölçülen gerçeğe göre
  // belirlendi; aşılırsa bir gerileme olmuş demektir.
  //
  // 38 KB: /sohbetler ve /sozluk arşivin tamamını kart olarak basar.
  // Bu bilinçli bir karar — JS kapalıyken ve arama motorları için tüm
  // bölümler sayfada durur. 101 bölümlük liste 35 KB'a sığıyor.
  htmlGzip: 38 * 1024,
  cssGzip: 26 * 1024,
  jsGzip: 60 * 1024,    // takımyıldız ve oyun motoru hariç ilk yük
};

const problems = [];
const note = (kind, msg) => problems.push({ kind, msg });

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const gz = (buf) => gzipSync(buf, { level: 9 }).length;

async function main() {
  const files = await walk(DIST);
  const html = files.filter((f) => f.endsWith('.html'));
  const routes = new Set(
    html.map((f) => '/' + relative(DIST, f).replace(/\.html$/, '').replace(/\/index$/, ''))
  );
  routes.add('/');
  const assets = new Set(files.map((f) => '/' + relative(DIST, f)));

  console.log(`Sayfa: ${html.length}   Dosya: ${files.length}`);

  // ── Bağlantılar ──
  let checked = 0;
  const broken = new Map();

  for (const f of html) {
    const src = await readFile(f, 'utf8');
    const from = '/' + relative(DIST, f).replace(/\.html$/, '');

    for (const m of src.matchAll(/href="([^"]+)"/g)) {
      let href = m[1];
      if (/^(https?:|mailto:|tel:|#|data:|javascript:)/.test(href)) continue;
      href = href.split('#')[0].split('?')[0];
      if (!href || !href.startsWith('/')) continue;
      checked++;

      const clean = href.replace(/\/$/, '') || '/';
      if (routes.has(clean) || assets.has(href) || assets.has(clean)) continue;
      if (!broken.has(href)) broken.set(href, new Set());
      broken.get(href).add(from);
    }
  }

  console.log(`Denetlenen iç bağlantı: ${checked}`);
  if (broken.size) {
    for (const [href, froms] of broken) {
      note('bağlantı', `${href}  ←  ${[...froms].slice(0, 3).join(', ')}${froms.size > 3 ? ` (+${froms.size - 3})` : ''}`);
    }
  }

  // ── Meta ve erişilebilirlik ──
  let maxHtml = 0, maxHtmlPage = '';
  for (const f of html) {
    const src = await readFile(f, 'utf8');
    const page = '/' + relative(DIST, f);

    const g = gz(Buffer.from(src));
    if (g > maxHtml) { maxHtml = g; maxHtmlPage = page; }
    if (g > BUDGET.htmlGzip) {
      note('ağırlık', `${page} — ${(g / 1024).toFixed(1)} KB gzip (${(src.length / 1024).toFixed(0)} KB ham)`);
    }

    if (!/<title>[^<]{5,}<\/title>/.test(src)) note('meta', `${page} — başlık yok`);
    if (!/name="description" content="[^"]{20,}"/.test(src)) note('meta', `${page} — açıklama yok/kısa`);
    if (!/rel="canonical"/.test(src)) note('meta', `${page} — canonical yok`);
    if (!/<html lang="tr"/.test(src)) note('meta', `${page} — lang yok`);

    const h1 = (src.match(/<h1[\s>]/g) ?? []).length;
    if (h1 !== 1) note('yapı', `${page} — ${h1} adet h1`);

    const ids = [...src.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    const dup = ids.filter((v, i) => ids.indexOf(v) !== i);
    if (dup.length) note('yapı', `${page} — yinelenen id: ${[...new Set(dup)].join(', ')}`);

    const imgs = src.match(/<img\b[^>]*>/g) ?? [];
    const noAlt = imgs.filter((t) => !/\balt=/.test(t)).length;
    if (noAlt) note('erişim', `${page} — ${noAlt} görselde alt yok`);
  }

  // ── Varlık ağırlıkları ──
  console.log('\n── Varlık ağırlıkları (gzip) ──');
  const css = files.filter((f) => f.endsWith('.css'));
  const js = files.filter((f) => f.endsWith('.js'));

  let cssTotal = 0;
  for (const f of css) {
    const g = gz(await readFile(f));
    cssTotal += g;
    console.log(`  CSS  ${relative(DIST, f).padEnd(46)} ${(g / 1024).toFixed(1)} KB`);
  }

  const jsSizes = [];
  for (const f of js) {
    const g = gz(await readFile(f));
    jsSizes.push({ f: relative(DIST, f), g });
  }
  jsSizes.sort((a, b) => b.g - a.g);
  for (const { f, g } of jsSizes) console.log(`  JS   ${f.padEnd(46)} ${(g / 1024).toFixed(1)} KB`);

  // three.js parçası yalnızca /uzay rotasında; ilk yük bütçesine girmez.
  const threeChunk = jsSizes.find((x) => /three/i.test(x.f));
  const gameChunk = jsSizes.find((x) => /engine|data/i.test(x.f));
  const eager = jsSizes
    .filter((x) => x !== threeChunk && x !== gameChunk)
    .reduce((a, x) => a + x.g, 0);

  console.log(`\n  Toplam CSS (gzip)        : ${(cssTotal / 1024).toFixed(1)} KB   bütçe ${(BUDGET.cssGzip / 1024).toFixed(0)} KB`);
  console.log(`  İlk yük JS (gzip)        : ${(eager / 1024).toFixed(1)} KB   bütçe ${(BUDGET.jsGzip / 1024).toFixed(0)} KB`);
  if (threeChunk) console.log(`  three.js (yalnız /uzay)  : ${(threeChunk.g / 1024).toFixed(1)} KB`);
  if (gameChunk) console.log(`  oyun motoru (yalnız oyun): ${(gameChunk.g / 1024).toFixed(1)} KB`);

  if (cssTotal > BUDGET.cssGzip) note('bütçe', `CSS ${(cssTotal / 1024).toFixed(1)} KB > ${(BUDGET.cssGzip / 1024).toFixed(0)} KB`);
  if (eager > BUDGET.jsGzip) note('bütçe', `İlk yük JS ${(eager / 1024).toFixed(1)} KB > ${(BUDGET.jsGzip / 1024).toFixed(0)} KB`);

  // ── Örnek sayfa ağırlığı ──
  const home = await readFile(resolve(DIST, 'index.html'));
  console.log(`\n  Ana sayfa HTML (gzip)    : ${(gz(home) / 1024).toFixed(1)} KB`);
  console.log(`  En büyük HTML (gzip)     : ${maxHtmlPage} — ${(maxHtml / 1024).toFixed(1)} KB`);

  // ── Sitemap ──
  const sm = await readFile(resolve(DIST, 'sitemap.xml'), 'utf8').catch(() => '');
  if (!sm) note('sitemap', 'sitemap.xml üretilmemiş');
  else {
    const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const missing = locs.filter((l) => {
      const path = l.replace('https://entelektuelsozluk.com', '') || '/';
      return !routes.has(path.replace(/\/$/, '') || '/');
    });
    console.log(`  Sitemap girdisi          : ${locs.length}`);
    if (missing.length) note('sitemap', `${missing.length} adres siteye karşılık gelmiyor: ${missing.slice(0, 3).join(', ')}`);
  }

  // ── Rapor ──
  console.log('\n' + '─'.repeat(64));
  if (!problems.length) {
    console.log('✓ Denetim temiz — sorun bulunamadı.');
    return;
  }
  const byKind = {};
  for (const p of problems) (byKind[p.kind] ??= []).push(p.msg);
  for (const [kind, msgs] of Object.entries(byKind)) {
    console.log(`\n${kind.toUpperCase()} (${msgs.length})`);
    msgs.slice(0, 12).forEach((m) => console.log(`  ✗ ${m}`));
    if (msgs.length > 12) console.log(`  … ve ${msgs.length - 12} tane daha`);
  }
  process.exitCode = 1;
}

main().catch((e) => { console.error(e); process.exit(1); });
