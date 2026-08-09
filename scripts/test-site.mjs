/**
 * Tarayıcı testi — derlenmiş siteyi gerçek Chromium'da gezer.
 *
 * Kontroller:
 *   · her rota türünde konsol hatası / kırık istek var mı
 *   · takımyıldız sahnesi gerçekten çiziliyor mu (WebGL)
 *   · oynatıcı sayfa geçişinde hayatta kalıyor mu
 *   · oyunlar açılıyor mu
 *   · arama sonuç veriyor mu
 *   · temel erişilebilirlik: başlık düzeni, alt metinler, odak
 *   · yatay taşma (mobil ve masaüstü)
 */
import { chromium } from 'playwright';
import { readdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = process.env.BASE ?? 'http://localhost:4321';

const results = [];
const pass = (t, d = '') => results.push({ ok: true, t, d });
const fail = (t, d = '') => results.push({ ok: false, t, d });

/** Sayfayı açar; konsol hatalarını ve başarısız istekleri toplar. */
async function visit(ctx, path, { wait = 'load' } = {}) {
  const page = await ctx.newPage();
  const errors = [];
  const failed = [];

  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 200));
  });
  page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message.slice(0, 200)}`));
  page.on('requestfailed', (r) => {
    const u = r.url();
    // Ses dosyaları ve dış alan adları testin konusu değil.
    if (/anchor\.fm|cloudfront|\.mp3/.test(u)) return;
    failed.push(`${r.failure()?.errorText} ${u.slice(0, 110)}`);
  });
  page.on('response', (r) => {
    if (r.status() >= 400 && r.url().startsWith(BASE)) {
      failed.push(`HTTP ${r.status()} ${r.url().replace(BASE, '')}`);
    }
  });

  const res = await page.goto(BASE + path, { waitUntil: wait, timeout: 30000 });
  return { page, errors, failed, status: res?.status() ?? 0 };
}

async function main() {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });

  // Örnek rotalar — her tür için birer temsilci.
  const files = await readdir(resolve(ROOT, 'dist/bolum'));
  const someEpisode = files.find((f) => f.endsWith('.html'))?.replace('.html', '');

  const routes = [
    ['/', 'Ana sayfa'],
    ['/uzay', 'Takımyıldız'],
    ['/sozluk', 'Sözlük'],
    ['/sohbetler', 'Sohbetler'],
    [`/bolum/${someEpisode}`, 'Bölüm'],
    ['/konu/felsefe', 'Küme'],
    ['/konuk/bugra', 'Konuk'],
    ['/seri/geek-kafa', 'Seri'],
    ['/kesif', 'Keşfet hub'],
    ['/kesif/kavram', 'Oyun'],
    ['/hakkinda', 'Hakkında'],
    ['/iletisim', 'İletişim'],
    ['/404', '404'],
  ];

  console.log('\n── Rota taraması ──');
  for (const [path, label] of routes) {
    const { page, errors, failed, status } = await visit(ctx, path);

    if (status >= 400) fail(`${label} (${path})`, `HTTP ${status}`);
    else if (errors.length) fail(`${label} (${path})`, errors[0]);
    else if (failed.length) fail(`${label} (${path})`, failed[0]);
    else pass(`${label} (${path})`);

    // Yatay taşma denetimi
    const overflow = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 2) fail(`${label} — yatay taşma`, `${overflow}px`);

    // Başlık düzeni: tam bir h1 olmalı
    const h1 = await page.locator('h1').count();
    if (h1 !== 1) fail(`${label} — h1 sayısı`, `${h1} adet (1 olmalı)`);

    // Alt metni olmayan görseller
    const noAlt = await page.evaluate(() =>
      [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).length);
    if (noAlt) fail(`${label} — alt metni yok`, `${noAlt} görsel`);

    await page.close();
  }

  // ── Takımyıldız sahnesi ──
  console.log('── Takımyıldız ──');
  {
    const { page, errors } = await visit(ctx, '/uzay');
    await page.waitForTimeout(2500);

    const ready = await page.locator('#cst[data-ready]').count();
    ready ? pass('Sahne hazır işareti') : fail('Sahne hazır işareti', 'data-ready yok');

    // WebGL bağlamı gerçekten kurulmuş mu
    const ctxOk = await page.evaluate(() => {
      const c = document.getElementById('cstCanvas');
      if (!c) return 'tuval yok';
      if (!c.width || !c.height) return 'tuval boyutsuz';
      return `${c.width}×${c.height}`;
    });
    String(ctxOk).includes('×') ? pass('Tuval boyutlandı', String(ctxOk)) : fail('Tuval boyutlandı', String(ctxOk));

    // Çizilen kareyi ekran görüntüsünden ölç. readPixels burada işe yaramaz:
    // preserveDrawingBuffer kapalıyken tampon kare sunulduktan sonra boşalır.
    const shot = await page.locator('#cstCanvas').screenshot();
    const stats = await page.evaluate(async (b64) => {
      const img = new Image();
      img.src = 'data:image/png;base64,' + b64;
      await img.decode();
      const cv = document.createElement('canvas');
      cv.width = img.width; cv.height = img.height;
      const g = cv.getContext('2d');
      g.drawImage(img, 0, 0);
      const d = g.getImageData(0, 0, cv.width, cv.height).data;
      let lit = 0, colored = 0;
      for (let i = 0; i < d.length; i += 4) {
        const sum = d[i] + d[i + 1] + d[i + 2];
        if (sum > 40) lit++;
        // Turuncu ya da yeşil baskın pikseller = yıldızlar
        if (d[i] > d[i + 2] + 18 || d[i + 1] > d[i + 2] + 14) colored++;
      }
      return { lit, colored, total: d.length / 4 };
    }, shot.toString('base64'));

    stats.lit > 300 && stats.colored > 100
      ? pass('Sahne çiziliyor', `${stats.lit} aydınlık, ${stats.colored} renkli piksel`)
      : fail('Sahne çiziliyor', `aydınlık ${stats.lit}, renkli ${stats.colored}`);

    // Küme etiketleri
    const labels = await page.locator('#cstLabels .cl').count();
    labels >= 8 ? pass('Küme etiketleri', `${labels} etiket`) : fail('Küme etiketleri', `${labels}`);

    // Erişilebilir liste sahnedeki her düğümü içermeli
    const links = await page.locator('#cstList a[data-node]').count();
    links === 165 ? pass('Klavye eşdeğeri', `${links} bağlantı`) : fail('Klavye eşdeğeri', `${links}/165`);

    if (errors.length) fail('Sahne konsol hatası', errors[0]);
    await page.close();
  }

  // ── Oynatıcı ──
  console.log('── Oynatıcı ──');
  {
    const { page } = await visit(ctx, `/bolum/${someEpisode}`);
    await page.waitForTimeout(600);

    // Ses akışını gerçekten indirmeden davranışı ölç.
    await page.route('**/*.mp3*', (r) => r.abort());
    await page.route('**/anchor.fm/**', (r) => r.abort());

    await page.locator('.ep-play').first().click();
    await page.waitForTimeout(500);

    const state = await page.getAttribute('#player', 'data-state');
    state && state !== 'idle' ? pass('Oynatıcı açıldı', `durum: ${state}`) : fail('Oynatıcı açıldı', String(state));

    const title = await page.textContent('#pbTitle');
    title && title !== '—' ? pass('Oynatıcı künyesi', title.slice(0, 40)) : fail('Oynatıcı künyesi', String(title));

    // Sayfa geçişinde <audio> aynı düğüm olarak kalmalı
    await page.evaluate(() => {
      (document.getElementById('audio')).dataset.mark = 'kalici';
    });
    await page.locator('a[href="/sozluk"]').first().click();
    await page.waitForTimeout(900);

    const survived = await page.evaluate(() =>
      document.getElementById('audio')?.dataset.mark === 'kalici');
    survived ? pass('Ses sayfa geçişinde korunuyor') : fail('Ses sayfa geçişinde korunuyor', 'audio düğümü yenilendi');

    await page.close();
  }

  // ── Arama ──
  console.log('── Arama ──');
  {
    const { page } = await visit(ctx, '/');
    await page.waitForTimeout(400);
    await page.keyboard.press('/');
    await page.waitForTimeout(250);

    const open = await page.isVisible('#srch');
    open ? pass('Arama kısayolu (/)') : fail('Arama kısayolu (/)');

    await page.fill('#srchInput', 'nietzsche');
    await page.waitForTimeout(300);
    const n = await page.locator('#srchResults a').count();
    n > 0 ? pass('Arama sonuç veriyor', `${n} sonuç`) : fail('Arama sonuç veriyor', '0 sonuç');

    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    (await page.isHidden('#srch')) ? pass('Arama Esc ile kapanıyor') : fail('Arama Esc ile kapanıyor');
    await page.close();
  }

  // ── Oyunlar ──
  console.log('── Oyunlar ──');
  {
    const keys = ['filozof', 'kavram', 'sudoku', 'hafiza', 'alinti', 'felsefe2048', 'zaman', 'ikilem'];
    for (const key of keys) {
      const { page, errors } = await visit(ctx, `/kesif/${key}`);
      await page.waitForTimeout(1200);
      const html = (await page.innerHTML('#gameModalContent')).trim();
      if (errors.length) fail(`Oyun ${key}`, errors[0]);
      else if (html.length > 120) pass(`Oyun ${key}`, `${html.length} karakter içerik`);
      else fail(`Oyun ${key}`, 'içerik oluşmadı');
      await page.close();
    }
  }

  // ── Mobil ──
  console.log('── Mobil ──');
  {
    const m = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 3,
      isMobile: true,
      hasTouch: true,
    });
    for (const [path, label] of [['/', 'Ana'], ['/uzay', 'Uzay'], [`/bolum/${someEpisode}`, 'Bölüm'], ['/kesif', 'Keşfet']]) {
      const page = await m.newPage();
      await page.goto(BASE + path, { waitUntil: 'load' });
      await page.waitForTimeout(700);
      const overflow = await page.evaluate(() =>
        document.documentElement.scrollWidth - document.documentElement.clientWidth);
      overflow <= 2 ? pass(`Mobil ${label}`) : fail(`Mobil ${label} — yatay taşma`, `${overflow}px`);
      await page.close();
    }
    await m.close();
  }

  // ── Hareket kısıtlaması ──
  console.log('── Hareket kısıtlaması ──');
  {
    const rm = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1280, height: 800 } });
    const page = await rm.newPage();
    await page.goto(BASE + '/', { waitUntil: 'load' });
    await page.waitForTimeout(900);
    const hidden = await page.evaluate(() =>
      [...document.querySelectorAll('.reveal')].filter((e) => getComputedStyle(e).opacity === '0').length);
    hidden === 0 ? pass('Hareket kısıtlıyken içerik görünür') : fail('Hareket kısıtlıyken içerik görünür', `${hidden} gizli öge`);
    await page.close();
    await rm.close();
  }

  // ── JavaScript kapalı ──
  console.log('── JavaScript kapalı ──');
  {
    const nj = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 800 } });
    const page = await nj.newPage();
    await page.goto(BASE + `/bolum/${someEpisode}`, { waitUntil: 'load' });
    const text = (await page.textContent('body')) ?? '';
    text.length > 800 ? pass('JS kapalıyken bölüm okunuyor', `${text.length} karakter`) : fail('JS kapalıyken bölüm okunuyor', `${text.length} karakter`);
    const links = await page.locator('a[href^="/bolum/"]').count();
    links > 0 ? pass('JS kapalıyken bağlantılar var', `${links} bağlantı`) : fail('JS kapalıyken bağlantılar var');
    await page.close();
    await nj.close();
  }

  await ctx.close();
  await browser.close();

  // ── Rapor ──
  const failed = results.filter((r) => !r.ok);
  console.log('\n' + '─'.repeat(64));
  for (const r of results) {
    console.log(`${r.ok ? '  ✓' : '  ✗'} ${r.t}${r.d ? `  — ${r.d}` : ''}`);
  }
  console.log('─'.repeat(64));
  console.log(`${results.length - failed.length}/${results.length} geçti`);
  if (failed.length) {
    console.log(`\n${failed.length} BAŞARISIZ:`);
    failed.forEach((f) => console.log(`  ✗ ${f.t} — ${f.d}`));
    process.exitCode = 1;
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
