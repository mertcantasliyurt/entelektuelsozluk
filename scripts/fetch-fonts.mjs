/**
 * Yazı tiplerini Google Fonts'tan indirip public/fonts altına yerleştirir ve
 * kendi @font-face bildirimlerimizi üretir.
 *
 * Neden kendi sunucumuzda: üçüncü taraf bağlantısı kurmadan, render'ı
 * engellemeden ve gizlilik sorunu doğurmadan yüklenirler. Türkçe için
 * latin-ext alt kümesi şart (ğ ş İ ı Ç).
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const FONT_DIR = resolve(ROOT, 'public/fonts');
const CSS_OUT = resolve(ROOT, 'src/styles/fonts.css');

// Chrome UA olmadan Google Fonts woff2 yerine eski biçimleri döndürür.
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36';

const FAMILIES = [
  { css: 'Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400', local: 'cormorant' },
  { css: 'Manrope:wght@300;400;500;600;700',                     local: 'manrope' },
  { css: 'DM+Mono:wght@400;500',                                 local: 'dmmono' },
];

const WANTED_SUBSETS = new Set(['latin', 'latin-ext']);

async function main() {
  await mkdir(FONT_DIR, { recursive: true });
  const blocks = [];

  for (const fam of FAMILIES) {
    const url = `https://fonts.googleapis.com/css2?family=${fam.css}&display=swap`;
    const res = await fetch(url, { headers: { 'user-agent': UA } });
    if (!res.ok) throw new Error(`${fam.local}: HTTP ${res.status}`);
    const css = await res.text();

    // Google CSS'i alt küme adını yorum satırı olarak yazar: /* latin-ext */
    const chunks = css.split(/\/\*\s*([a-z0-9-]+)\s*\*\//i).slice(1);
    let kept = 0;

    for (let i = 0; i < chunks.length; i += 2) {
      const subset = chunks[i];
      const body = chunks[i + 1] || '';
      if (!WANTED_SUBSETS.has(subset)) continue;

      const family = (body.match(/font-family:\s*'([^']+)'/) || [])[1];
      const style = (body.match(/font-style:\s*([a-z]+)/) || [])[1] || 'normal';
      const weight = (body.match(/font-weight:\s*([\d\s]+)/) || [])[1]?.trim() || '400';
      const src = (body.match(/src:\s*url\(([^)]+)\)/) || [])[1];
      const range = (body.match(/unicode-range:\s*([^;]+)/) || [])[1];
      if (!src || !family) continue;

      const file = `${fam.local}-${style}-${weight.replace(/\s+/g, '_')}-${subset}.woff2`;
      const bin = await fetch(src, { headers: { 'user-agent': UA } });
      if (!bin.ok) throw new Error(`${file}: HTTP ${bin.status}`);
      await writeFile(resolve(FONT_DIR, file), Buffer.from(await bin.arrayBuffer()));
      kept++;

      blocks.push(
        `@font-face {\n` +
        `  font-family: '${family}';\n` +
        `  font-style: ${style};\n` +
        `  font-weight: ${weight};\n` +
        `  font-display: swap;\n` +
        `  src: url('/fonts/${file}') format('woff2');\n` +
        (range ? `  unicode-range: ${range};\n` : '') +
        `}`
      );
    }
    console.log(`  ${fam.local}: ${kept} dosya`);
  }

  const header = '/* Otomatik üretildi — scripts/fetch-fonts.mjs. Elle düzenlemeyin. */\n\n';
  await writeFile(CSS_OUT, header + blocks.join('\n\n') + '\n', 'utf8');
  console.log(`✓ ${blocks.length} @font-face → src/styles/fonts.css`);
}

main().catch((e) => { console.error('✗ fetch-fonts:', e.message); process.exit(1); });
