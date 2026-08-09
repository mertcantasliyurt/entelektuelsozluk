/**
 * Anchor RSS akışlarını çeker ve normalize edilmiş bölüm verisi üretir.
 *
 * Çıktı: src/data/episodes.json  (depoya işlenir)
 *
 * Ağ hatasında mevcut episodes.json korunur ve build kırılmaz — böylece
 * Anchor erişilemez olduğunda dağıtım yine de tamamlanır.
 */
import { XMLParser } from 'fast-xml-parser';
import { writeFile, readFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  slugify, uniqueSlug, cleanDescription, excerpt,
  durationToSeconds, stripHtml,
} from '../src/lib/text.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(ROOT, 'src/data/episodes.json');

export const SHOWS = [
  {
    id: 'es',
    name: 'Entelektüel Sözlük',
    short: 'ES',
    feed: 'https://anchor.fm/s/cdc4e780/podcast/rss',
    tagline: 'Karmaşık dünyayı hap bilgi formatında anlaşılır kılan podcast sözlüğü.',
    spotify: 'https://open.spotify.com/show/2d67mimzHgUzFKcQ7LFiPs',
    instagram: 'https://www.instagram.com/entelektuelsozlukk/',
  },
  {
    id: 'kds',
    name: 'Kafamda Deli Sorular',
    short: 'KDS',
    feed: 'https://anchor.fm/s/14bbe900/podcast/rss',
    tagline: 'Çeşitli insanlarla doğal ve sohbet tadında; spontane düşüncelerin evi.',
    spotify: 'https://open.spotify.com/show/3LMz7tiX1PJBcyXNSXPt7c',
    instagram: 'https://www.instagram.com/kafamdadelisorularpodcast/',
    apple: 'https://podcasts.apple.com/us/podcast/kafamda-deli-sorular-podcast/id1501863215',
    amazon: 'https://www.amazon.com/Kafamda-Deli-Sorular-Podcast/dp/B08JJPTNQM',
  },
];

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@',
  cdataPropName: '__cdata',
  trimValues: true,
  parseTagValue: false,
  processEntities: true,
});

/** CDATA veya düz metin olabilen alanı düz metne indirger. */
function val(node) {
  if (node == null) return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return val(node[0]);
  if (typeof node === 'object') {
    if ('__cdata' in node) return val(node.__cdata);
    if ('#text' in node) return val(node['#text']);
  }
  return '';
}

function asArray(x) {
  if (x == null) return [];
  return Array.isArray(x) ? x : [x];
}

async function fetchFeed(url, tries = 3) {
  let lastErr;
  for (let i = 1; i <= tries; i++) {
    try {
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), 45_000);
      const res = await fetch(url, {
        signal: ctl.signal,
        headers: { 'user-agent': 'entelektuelsozluk.com site builder' },
      });
      clearTimeout(timer);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (err) {
      lastErr = err;
      if (i < tries) await new Promise((r) => setTimeout(r, 1500 * i));
    }
  }
  throw lastErr;
}

function normalizeItem(item, show, taken) {
  const title = val(item.title).trim();
  if (!title) return null;

  const rawDesc = val(item.description) || val(item['itunes:summary']) || val(item['content:encoded']);
  const description = cleanDescription(rawDesc);

  const enclosure = asArray(item.enclosure)[0] || {};
  const audioUrl = enclosure['@url'] || '';
  if (!audioUrl) return null;

  const pub = val(item.pubDate);
  const date = new Date(pub);
  const iso = Number.isNaN(date.getTime()) ? null : date.toISOString();

  const durationSec = durationToSeconds(val(item['itunes:duration']));

  const img = asArray(item['itunes:image'])[0];
  const image = (img && img['@href']) || show.image || '';

  const guid = val(item.guid) || audioUrl;

  return {
    id: guid,
    show: show.id,
    slug: uniqueSlug(slugify(title), taken),
    title,
    description,
    excerpt: excerpt(description, 190),
    audioUrl,
    audioBytes: Number(enclosure['@length']) || 0,
    date: iso,
    durationSec,
    image,
    sourceUrl: val(item.link) || '',
    episodeNo: Number(val(item['itunes:episode'])) || null,
    season: Number(val(item['itunes:season'])) || null,
  };
}

async function main() {
  const shows = [];
  const episodes = [];
  const taken = new Set();
  let failed = 0;

  for (const show of SHOWS) {
    process.stdout.write(`→ ${show.name} çekiliyor… `);
    let xml;
    try {
      xml = await fetchFeed(show.feed);
    } catch (err) {
      console.log(`HATA (${err.message})`);
      failed++;
      continue;
    }

    const doc = parser.parse(xml);
    const channel = doc?.rss?.channel;
    if (!channel) {
      console.log('HATA (channel bulunamadı)');
      failed++;
      continue;
    }

    const chImage = asArray(channel['itunes:image'])[0];
    const meta = {
      ...show,
      description: stripHtml(val(channel.description)),
      image: (chImage && chImage['@href']) || '',
      author: val(channel['itunes:author']) || 'Mert Can Taşlıyurt',
      link: val(channel.link),
    };
    delete meta.feed;
    meta.feed = show.feed;

    const items = asArray(channel.item);
    let added = 0;
    for (const item of items) {
      const ep = normalizeItem(item, meta, taken);
      if (ep) { episodes.push(ep); added++; }
    }
    shows.push(meta);
    console.log(`${added} bölüm`);
  }

  // Her iki akış da başarısızsa mevcut veriyi koru, build'i kırma.
  if (episodes.length === 0) {
    if (existsSync(OUT)) {
      console.warn('⚠ Hiçbir akış çekilemedi — mevcut episodes.json korunuyor.');
      return;
    }
    throw new Error('Akışlar çekilemedi ve önbellek yok — devam edilemiyor.');
  }

  // Kısmi başarısızlıkta eksik yayının bölümlerini eski veriden tamamla.
  if (failed > 0 && existsSync(OUT)) {
    const prev = JSON.parse(await readFile(OUT, 'utf8'));
    const haveShows = new Set(shows.map((s) => s.id));
    for (const s of prev.shows || []) if (!haveShows.has(s.id)) shows.push(s);
    for (const ep of prev.episodes || []) {
      if (!haveShows.has(ep.show)) { episodes.push(ep); taken.add(ep.slug); }
    }
    console.warn(`⚠ ${failed} akış çekilemedi — önbellekten tamamlandı.`);
  }

  episodes.sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  const payload = {
    generatedAt: new Date().toISOString(),
    shows,
    episodes,
  };

  await mkdir(dirname(OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify(payload, null, 2) + '\n', 'utf8');

  const byShow = Object.fromEntries(
    shows.map((s) => [s.id, episodes.filter((e) => e.show === s.id).length])
  );
  console.log(`✓ ${episodes.length} bölüm yazıldı → src/data/episodes.json`);
  console.log(`  ${Object.entries(byShow).map(([k, v]) => `${k}: ${v}`).join(', ')}`);
  console.log(`  en yeni: ${episodes[0]?.date?.slice(0, 10)} — ${episodes[0]?.title.slice(0, 60)}`);
}

main().catch((err) => {
  console.error('✗ fetch-feeds başarısız:', err.message);
  process.exit(1);
});
