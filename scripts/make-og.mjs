/**
 * Varsayılan sosyal paylaşım görselini üretir (1200×630).
 * Takımyıldız yerleşiminden gerçek düğüm konumlarını kullanır — görsel,
 * sitenin gerçekten gösterdiği şeyi gösterir.
 */
import sharp from 'sharp';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const W = 1200, H = 630;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function main() {
  const graph = JSON.parse(await readFile(resolve(ROOT, 'src/data/constellation.json'), 'utf8'));
  const eps = JSON.parse(await readFile(resolve(ROOT, 'src/data/episodes.json'), 'utf8'));

  // Düğümleri x/z düzlemine düşür ve tuvale sığdır.
  const pts = graph.nodes.map((n) => ({ x: n.pos[0], y: n.pos[2], r: n.size, show: n.show }));
  const maxR = Math.max(...pts.map((p) => Math.hypot(p.x, p.y)));
  const scale = (H * 0.62) / maxR;
  const cx = W * 0.70, cy = H * 0.5;

  const stars = pts
    .map((p) => {
      const x = cx + p.x * scale;
      const y = cy + p.y * scale;
      if (x < -20 || x > W + 20 || y < -20 || y > H + 20) return '';
      const r = Math.max(1.1, p.r * 1.5);
      const c = p.show === 'es' ? '#e8853a' : '#7fb187';
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${c}" opacity="0.9"/>`;
    })
    .join('');

  const total = eps.episodes.length;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="glowEs" cx="50%" cy="50%">
      <stop offset="0%" stop-color="#e8853a" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#e8853a" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowKds" cx="50%" cy="50%">
      <stop offset="0%" stop-color="#7fb187" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#7fb187" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#06070c" stop-opacity="1"/>
      <stop offset="52%" stop-color="#06070c" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="#06070c" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="#06070c"/>
  <ellipse cx="${cx}" cy="${cy}" rx="420" ry="330" fill="url(#glowEs)"/>
  <ellipse cx="${cx - 120}" cy="${cy + 90}" rx="330" ry="260" fill="url(#glowKds)"/>
  ${stars}
  <rect width="${W * 0.72}" height="${H}" fill="url(#fade)"/>

  <text x="76" y="212" font-family="Georgia, 'Times New Roman', serif" font-size="104" fill="#ede9e1" letter-spacing="-3">Düşünce</text>
  <text x="76" y="316" font-family="Georgia, 'Times New Roman', serif" font-size="104" fill="#f2a868" font-style="italic" letter-spacing="-3">Uzayı</text>

  <rect x="78" y="352" width="54" height="2" fill="#e8853a"/>

  <text x="76" y="404" font-family="Helvetica, Arial, sans-serif" font-size="26" fill="#adb2c0">${esc('Entelektüel Sözlük & Kafamda Deli Sorular')}</text>
  <text x="76" y="446" font-family="Helvetica, Arial, sans-serif" font-size="22" fill="#757b8d">${total} bölümlük arşiv, gezilebilir bir harita olarak</text>

  <g font-family="Menlo, monospace" font-size="18" fill="#757b8d">
    <circle cx="82" cy="530" r="6" fill="#e8853a"/>
    <text x="98" y="536">Entelektüel Sözlük</text>
    <circle cx="368" cy="530" r="6" fill="#7fb187"/>
    <text x="384" y="536">Kafamda Deli Sorular</text>
  </g>

  <text x="76" y="586" font-family="Menlo, monospace" font-size="17" fill="#565c6e" letter-spacing="2">ENTELEKTUELSOZLUK.COM</text>
</svg>`;

  await mkdir(resolve(ROOT, 'public'), { recursive: true });
  await sharp(Buffer.from(svg)).png({ quality: 92, compressionLevel: 9 }).toFile(resolve(ROOT, 'public/og-default.png'));

  // Dokunmatik simge — aynı yıldız motifi, kare biçimde.
  const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  <rect width="180" height="180" rx="40" fill="#06070c"/>
  <circle cx="90" cy="90" r="62" fill="none" stroke="#2c3244" stroke-width="4"/>
  <circle cx="68" cy="74" r="23" fill="#e8853a"/>
  <circle cx="118" cy="114" r="15" fill="#7fb187"/>
</svg>`;
  await sharp(Buffer.from(icon)).png().toFile(resolve(ROOT, 'public/apple-touch-icon.png'));

  console.log('✓ public/og-default.png (1200×630)');
  console.log('✓ public/apple-touch-icon.png (180×180)');
}

main().catch((e) => { console.error('✗ make-og:', e.message); process.exit(1); });
