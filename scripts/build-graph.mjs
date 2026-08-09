/**
 * episodes.json → constellation.json
 *
 * Bölümleri konulara ayırır, konuk ve serileri tespit eder, kavram
 * benzerliğinden bağ çizgileri kurar ve 3B galaksi yerleşimini hesaplar.
 *
 * Yerleşim burada, build anında bir kez hesaplanır; tarayıcı yalnızca
 * hazır koordinatları çizer.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TOPICS, TOPIC_KEYWORDS, STOPWORDS } from './lib/topics.mjs';
import { trLower, slugify, uniqueSlug } from '../src/lib/text.mjs';
import { prepare, scoreKeywords, tokenize } from './lib/match.mjs';
import { extractPerson, extractSeries } from './lib/people.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const IN = resolve(ROOT, 'src/data/episodes.json');
const OUT = resolve(ROOT, 'src/data/constellation.json');

// ── Yinelenebilir sözde-rastgelelik ────────────────────────────────
// Math.random() kullanılmıyor: aynı veri her build'de aynı yerleşimi üretmeli,
// yoksa her dağıtımda yıldızlar yer değiştirir.
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

// ── Konu sınıflandırma ─────────────────────────────────────────────
// Eşik: bu puanın altındaki eşleşmeler tesadüf sayılır ve yayın
// varsayılanına düşülür.
const TOPIC_MIN_SCORE = 4;

function classify(ep) {
  // Başlık iki kat ağırlıklı: ES'in tek kavramlık başlıkları belirleyicidir.
  const prepared = prepare(`${ep.title} ${ep.title} ${ep.description}`);

  const scores = {};
  for (const [topic, keywords] of Object.entries(TOPIC_KEYWORDS)) {
    const { total } = scoreKeywords(prepared, keywords);
    if (total > 0) scores[topic] = total;
  }

  const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const strong = ranked.filter(([, s]) => s >= TOPIC_MIN_SCORE);

  if (strong.length === 0) {
    return { primary: ep.show === 'kds' ? 'sohbet' : 'felsefe', all: [] };
  }

  // KDS'de "sohbet" ancak başka güçlü konu yoksa birincil olur —
  // aksi hâlde 101 bölümün tamamı tek kümede toplanırdı.
  let primary = strong[0][0];
  if (primary === 'sohbet' && strong.length > 1) primary = strong[1][0];

  return { primary, all: strong.map(([t]) => t) };
}

// ── Kavram anahtarları ─────────────────────────────────────────────
function conceptTokens(ep) {
  const words = tokenize(`${ep.title} ${ep.title} ${ep.excerpt}`)
    .filter((w) => w.length >= 4 && !STOPWORDS.has(w));

  const counts = new Map();
  for (const w of words) {
    // Basit Türkçe gövdeleme: yaygın çekim eklerini kırp.
    const stem = w.replace(/(lar[ıi]n?|ler[ıi]n?|lar|ler|n[ıiuü]n|[ıiuü]n|[ıiuü]m|s[ıiuü]|[ıiuü]yla|iyle|den|dan|de|da|te|ta|ye|ya|yi|yı|yu|yü)$/u, '');
    const key = stem.length >= 4 ? stem : w;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return counts;
}

// ── Ana akış ───────────────────────────────────────────────────────
async function main() {
  const data = JSON.parse(await readFile(IN, 'utf8'));
  const episodes = data.episodes.slice();

  // 1) Sınıflandırma + kavram çıkarımı
  const docs = episodes.map((ep) => {
    const { primary, all } = classify(ep);
    return { ep, topic: primary, topics: all, tokens: conceptTokens(ep) };
  });

  // 1b) Kendi sarmal kolunu hak etmeyecek kadar küçük kümeleri devret.
  //     Bir avuç bölümlük konu, galakside boş bir kol olarak görünür.
  const MIN_CLUSTER = 4;
  for (let pass = 0; pass < 3; pass++) {
    const counts = docs.reduce((a, d) => (a[d.topic] = (a[d.topic] || 0) + 1, a), {});
    const tiny = new Set(Object.entries(counts).filter(([, n]) => n < MIN_CLUSTER).map(([t]) => t));
    if (tiny.size === 0) break;
    for (const d of docs) {
      if (!tiny.has(d.topic)) continue;
      const next = d.topics.find((t) => t !== d.topic && !tiny.has(t));
      d.topic = next || (d.ep.show === 'kds' ? 'sohbet' : 'felsefe');
    }
  }

  // 2) Ters indeks — bir kavramı kaç bölüm paylaşıyor
  const df = new Map();
  for (const d of docs) for (const t of d.tokens.keys()) df.set(t, (df.get(t) || 0) + 1);

  // Çok yaygın ve çok nadir kavramları at; kalan tf-idf ağırlıklı vektör olur.
  const N = docs.length;
  for (const d of docs) {
    d.vec = new Map();
    let norm = 0;
    for (const [t, tf] of d.tokens) {
      const n = df.get(t);
      if (n < 2 || n > N * 0.25) continue;
      const w = (1 + Math.log(tf)) * Math.log(N / n);
      d.vec.set(t, w);
      norm += w * w;
    }
    d.norm = Math.sqrt(norm) || 1;
  }

  // 3) Konuklar / eş sunucular ve seriler
  const guestMap = new Map();   // ad → { name, role, slug, episodes[] }
  const seriesMap = new Map();  // başlık → { title, kind, slug, episodes[] }
  const guestSlugs = new Set();
  const seriesSlugs = new Set();

  for (const d of docs) {
    const p = extractPerson(d.ep.title, d.ep.show);
    if (p) {
      if (!guestMap.has(p.name)) {
        guestMap.set(p.name, { name: p.name, role: p.role, slug: '', episodes: [] });
      }
      guestMap.get(p.name).episodes.push(d.ep.slug);
      d.guest = p.name;
    }
    const s = extractSeries(d.ep.title);
    if (s) {
      if (!seriesMap.has(s.title)) {
        seriesMap.set(s.title, { title: s.title, kind: s.kind, slug: '', episodes: [] });
      }
      seriesMap.get(s.title).episodes.push(d.ep.slug);
      d.seriesKey = s.title;
      d.seriesPart = s.part;
    }
  }

  // Tek bölümlük "seri" seri değildir.
  for (const [k, v] of seriesMap) if (v.episodes.length < 2) seriesMap.delete(k);
  for (const d of docs) if (d.seriesKey && !seriesMap.has(d.seriesKey)) delete d.seriesKey;

  // Rol bölüm sayısından türetilir: üç ve üzeri görünen kişi düzenli eş sunucudur.
  for (const g of guestMap.values()) {
    g.role = g.episodes.length >= 3 ? 'es-sunucu' : 'konuk';
    g.slug = uniqueSlug(slugify(g.name), guestSlugs);
  }
  for (const s of seriesMap.values()) s.slug = uniqueSlug(slugify(s.title), seriesSlugs);

  // 4) Bağ çizgileri
  const bySlug = new Map(docs.map((d) => [d.ep.slug, d]));
  const linkSet = new Map();
  const addLink = (a, b, kind, weight) => {
    if (a === b) return;
    const key = a < b ? `${a}|${b}` : `${b}|${a}`;
    const prev = linkSet.get(key);
    if (!prev || weight > prev.weight) {
      linkSet.set(key, { source: a < b ? a : b, target: a < b ? b : a, kind, weight });
    }
  };

  for (const s of seriesMap.values()) {
    const eps = s.episodes;
    for (let i = 0; i < eps.length - 1; i++) addLink(eps[i], eps[i + 1], 'seri', 1.0);
  }
  for (const g of guestMap.values()) {
    if (g.episodes.length < 2) continue;
    const eps = g.episodes;
    for (let i = 0; i < eps.length - 1; i++) addLink(eps[i], eps[i + 1], 'konuk', 0.8);
  }

  // Kavram benzerliği: her bölüm için en güçlü 2 komşu (karşılıklı olmayabilir).
  for (let i = 0; i < docs.length; i++) {
    const a = docs[i];
    const sims = [];
    for (let j = 0; j < docs.length; j++) {
      if (i === j) continue;
      const b = docs[j];
      let dot = 0;
      const [small, large] = a.vec.size < b.vec.size ? [a.vec, b.vec] : [b.vec, a.vec];
      for (const [t, w] of small) { const w2 = large.get(t); if (w2) dot += w * w2; }
      if (dot <= 0) continue;
      sims.push([b.ep.slug, dot / (a.norm * b.norm)]);
    }
    sims.sort((x, y) => y[1] - x[1]);
    for (const [slug, sim] of sims.slice(0, 2)) {
      if (sim < 0.18) break;
      addLink(a.ep.slug, slug, 'kavram', sim);
    }
    a.related = sims.slice(0, 6).filter(([, s]) => s >= 0.10).map(([slug, s]) => ({ slug, sim: Number(s.toFixed(3)) }));
  }

  // 5) Galaksi yerleşimi
  //    açı  = konu (her konu bir sarmal kol)
  //    yarıçap = eskilik (yeni bölümler merkezde, kamera orada başlar)
  //    yükseklik = yayın (ES üstte, KDS altta) + süreye bağlı hafif kayma
  const dates = episodes.map((e) => new Date(e.date).getTime()).filter((n) => !Number.isNaN(n));
  const tMin = Math.min(...dates);
  const tMax = Math.max(...dates);
  const span = Math.max(1, tMax - tMin);

  const usedTopics = TOPICS.filter((t) => docs.some((d) => d.topic === t.id));
  const topicIndex = new Map(usedTopics.map((t, i) => [t.id, i]));
  const K = usedTopics.length;

  const R_MIN = 14;
  const R_MAX = 132;
  const TWIST = 2.15;        // sarmal kolların bükülmesi
  const ARM_WIDTH = 0.30;    // kol içi açısal saçılma (radyan)
  const Y_SHOW = 7.5;        // yayın ayrımı
  const Y_JITTER = 9;

  for (const d of docs) {
    const rnd = mulberry32(hashStr(d.ep.slug));
    const t = (new Date(d.ep.date).getTime() - tMin) / span; // 0 eski → 1 yeni
    const age = 1 - t;

    const armBase = (topicIndex.get(d.topic) ?? 0) / K * Math.PI * 2;
    const r = R_MIN + Math.pow(age, 0.85) * (R_MAX - R_MIN);
    const spread = (rnd() - 0.5) * 2 * ARM_WIDTH * (0.45 + 0.55 * age);
    const theta = armBase + TWIST * (r / R_MAX) + spread;

    const durMin = d.ep.durationSec / 60;
    const sizeT = Math.min(1, Math.log10(1 + durMin) / Math.log10(1 + 75));

    d.pos = [
      Math.cos(theta) * r,
      (d.ep.show === 'es' ? 1 : -1) * Y_SHOW + (rnd() - 0.5) * Y_JITTER,
      Math.sin(theta) * r,
    ];
    d.size = 0.55 + sizeT * 2.15;
    d.sizeT = Number(sizeT.toFixed(3));
    d.recency = Number(t.toFixed(4));
  }

  // 6) Üst üste binmeyi çözen hafif gevşetme (kodlamayı bozmayacak kadar)
  const RELAX_ROUNDS = 90;
  const cell = 7;
  for (let round = 0; round < RELAX_ROUNDS; round++) {
    const grid = new Map();
    for (const d of docs) {
      const k = `${Math.round(d.pos[0] / cell)},${Math.round(d.pos[1] / cell)},${Math.round(d.pos[2] / cell)}`;
      if (!grid.has(k)) grid.set(k, []);
      grid.get(k).push(d);
    }
    for (const d of docs) {
      const cx = Math.round(d.pos[0] / cell), cy = Math.round(d.pos[1] / cell), cz = Math.round(d.pos[2] / cell);
      let fx = 0, fy = 0, fz = 0;
      for (let ax = -1; ax <= 1; ax++) for (let ay = -1; ay <= 1; ay++) for (let az = -1; az <= 1; az++) {
        const bucket = grid.get(`${cx + ax},${cy + ay},${cz + az}`);
        if (!bucket) continue;
        for (const o of bucket) {
          if (o === d) continue;
          let dx = d.pos[0] - o.pos[0], dy = d.pos[1] - o.pos[1], dz = d.pos[2] - o.pos[2];
          const d2 = dx * dx + dy * dy + dz * dz;
          const want = (d.size + o.size) * 1.5;
          if (d2 > want * want || d2 === 0) continue;
          const dist = Math.sqrt(d2) || 0.001;
          const push = (want - dist) / dist * 0.28;
          fx += dx * push; fy += dy * push; fz += dz * push;
        }
      }
      d.pos[0] += fx; d.pos[1] += fy; d.pos[2] += fz;
    }
  }

  // 7) Konu kümesi merkezleri (etiketlerin duracağı yer)
  const clusters = usedTopics.map((t) => {
    const members = docs.filter((d) => d.topic === t.id);
    const c = members.reduce((acc, d) => [acc[0] + d.pos[0], acc[1] + d.pos[1], acc[2] + d.pos[2]], [0, 0, 0]);
    const n = members.length || 1;
    return {
      id: t.id,
      name: t.name,
      blurb: t.blurb,
      hue: t.hue,
      count: members.length,
      center: c.map((v) => Number((v / n).toFixed(2))),
      radius: Number(Math.max(
        ...members.map((d) => Math.hypot(d.pos[0] - c[0] / n, d.pos[1] - c[1] / n, d.pos[2] - c[2] / n)),
        1
      ).toFixed(2)),
    };
  });

  // 8) Çıktı
  const nodes = docs.map((d) => ({
    slug: d.ep.slug,
    show: d.ep.show,
    topic: d.topic,
    topics: d.topics,
    title: d.ep.title,
    date: d.ep.date,
    durationSec: d.ep.durationSec,
    pos: d.pos.map((v) => Number(v.toFixed(2))),
    size: Number(d.size.toFixed(3)),
    sizeT: d.sizeT,
    recency: d.recency,
    guest: d.guest || null,
    series: d.seriesKey ? seriesMap.get(d.seriesKey).slug : null,
    related: d.related || [],
  }));

  const links = [...linkSet.values()].map((l) => ({ ...l, weight: Number(l.weight.toFixed(3)) }));

  const payload = {
    generatedAt: new Date().toISOString(),
    bounds: { rMin: R_MIN, rMax: R_MAX },
    topics: clusters,
    nodes,
    links,
    guests: [...guestMap.values()]
      .map((g) => ({ ...g, count: g.episodes.length }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'tr')),
    series: [...seriesMap.values()]
      .map((s) => ({ ...s, count: s.episodes.length }))
      .sort((a, b) => b.count - a.count),
  };

  await writeFile(OUT, JSON.stringify(payload) + '\n', 'utf8');

  // ── Rapor ──
  console.log(`✓ ${nodes.length} düğüm, ${links.length} bağ → src/data/constellation.json`);
  console.log('\n  Konu dağılımı:');
  for (const c of clusters.sort((a, b) => b.count - a.count)) {
    console.log(`    ${c.name.padEnd(11)} ${String(c.count).padStart(3)}  ${'▪'.repeat(Math.round(c.count / 2))}`);
  }
  console.log(`\n  Konuk: ${payload.guests.length}  ·  Seri: ${payload.series.length}`);
  console.log('  Bağ türleri:', JSON.stringify(
    links.reduce((a, l) => (a[l.kind] = (a[l.kind] || 0) + 1, a), {})
  ));
  console.log(`\n  En çok bölümlü konuklar:`);
  for (const g of payload.guests.slice(0, 8)) console.log(`    ${String(g.count).padStart(2)} × ${g.name}`);
  console.log(`\n  Seriler:`);
  for (const s of payload.series.slice(0, 8)) console.log(`    ${String(s.count).padStart(2)} × ${s.title.slice(0, 62)}`);
}

main().catch((err) => {
  console.error('✗ build-graph başarısız:', err);
  process.exit(1);
});
