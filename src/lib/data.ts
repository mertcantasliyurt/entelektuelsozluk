/**
 * Build anında üretilen JSON'lara tek erişim noktası.
 * Sayfalar bu modülü kullanır; JSON şekli değişirse tek yer güncellenir.
 */
import episodesJson from '../data/episodes.json';
import constellationJson from '../data/constellation.json';

export interface Episode {
  id: string;
  show: 'es' | 'kds';
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  audioUrl: string;
  audioBytes: number;
  date: string;
  durationSec: number;
  image: string;
  sourceUrl: string;
  episodeNo: number | null;
  season: number | null;
}

export interface Show {
  id: 'es' | 'kds';
  name: string;
  short: string;
  feed: string;
  tagline: string;
  description: string;
  image: string;
  author: string;
  link: string;
  spotify?: string;
  instagram?: string;
  apple?: string;
  amazon?: string;
}

export interface Node {
  slug: string;
  show: 'es' | 'kds';
  topic: string;
  topics: string[];
  title: string;
  date: string;
  durationSec: number;
  pos: [number, number, number];
  size: number;
  sizeT: number;
  recency: number;
  guest: string | null;
  series: string | null;
  related: { slug: string; sim: number }[];
}

export interface Topic {
  id: string;
  name: string;
  blurb: string;
  count: number;
  center: [number, number, number];
  radius: number;
}

export interface Person {
  name: string;
  role: 'konuk' | 'es-sunucu';
  slug: string;
  episodes: string[];
  count: number;
}

export interface Series {
  title: string;
  kind: string;
  slug: string;
  episodes: string[];
  count: number;
}

const raw = episodesJson as unknown as {
  generatedAt: string;
  shows: Show[];
  episodes: Episode[];
};
const graph = constellationJson as unknown as {
  generatedAt: string;
  bounds: { rMin: number; rMax: number };
  topics: Topic[];
  nodes: Node[];
  links: { source: string; target: string; kind: string; weight: number }[];
  guests: Person[];
  series: Series[];
};

// ── Temel koleksiyonlar ──────────────────────────────────────
export const episodes = raw.episodes;
export const shows = raw.shows;
export const generatedAt = raw.generatedAt;

export const topics = graph.topics;
export const nodes = graph.nodes;
export const links = graph.links;
export const guests = graph.guests;
export const seriesList = graph.series;
export const bounds = graph.bounds;

// ── İndeksler ────────────────────────────────────────────────
const epBySlug = new Map(episodes.map((e) => [e.slug, e]));
const nodeBySlug = new Map(nodes.map((n) => [n.slug, n]));
const showById = new Map(shows.map((s) => [s.id, s]));
const topicById = new Map(topics.map((t) => [t.id, t]));
const guestBySlug = new Map(guests.map((g) => [g.slug, g]));
const seriesBySlug = new Map(seriesList.map((s) => [s.slug, s]));

export const getEpisode = (slug: string) => epBySlug.get(slug);
export const getNode = (slug: string) => nodeBySlug.get(slug);
export const getShow = (id: string) => showById.get(id as 'es' | 'kds');
export const getTopic = (id: string) => topicById.get(id);
export const getGuest = (slug: string) => guestBySlug.get(slug);
export const getSeries = (slug: string) => seriesBySlug.get(slug);

// ── Türetilmiş görünümler ────────────────────────────────────
export const byShow = (show: 'es' | 'kds') => episodes.filter((e) => e.show === show);

export const latest = (n = 8, show?: 'es' | 'kds') =>
  (show ? byShow(show) : episodes).slice(0, n);

/** Bir bölümle ilgili bölümler: önce kavram benzerliği, sonra aynı konu. */
export function relatedEpisodes(slug: string, limit = 4): Episode[] {
  const node = nodeBySlug.get(slug);
  if (!node) return [];

  const out: Episode[] = [];
  const seen = new Set([slug]);

  for (const r of node.related) {
    const ep = epBySlug.get(r.slug);
    if (ep && !seen.has(ep.slug)) { out.push(ep); seen.add(ep.slug); }
    if (out.length >= limit) return out;
  }

  // Yeterli benzer yoksa aynı kümeden, tarihçe en yakın olanlarla tamamla.
  const sameTopic = nodes
    .filter((n) => n.topic === node.topic && !seen.has(n.slug))
    .sort((a, b) => Math.abs(a.recency - node.recency) - Math.abs(b.recency - node.recency));

  for (const n of sameTopic) {
    const ep = epBySlug.get(n.slug);
    if (ep) { out.push(ep); seen.add(ep.slug); }
    if (out.length >= limit) break;
  }
  return out;
}

/** Bir konuya ait bölümler, yeniden eskiye. */
export const episodesByTopic = (topicId: string) =>
  nodes.filter((n) => n.topic === topicId)
    .map((n) => epBySlug.get(n.slug)!)
    .filter(Boolean)
    .sort((a, b) => b.date.localeCompare(a.date));

/** Bir kişinin bölümleri. */
export const episodesByPerson = (slug: string) =>
  (guestBySlug.get(slug)?.episodes ?? [])
    .map((s) => epBySlug.get(s)!)
    .filter(Boolean)
    .sort((a, b) => b.date.localeCompare(a.date));

/** Bir serinin bölümleri, eskiden yeniye (okuma sırası). */
export const episodesBySeries = (slug: string) =>
  (seriesBySlug.get(slug)?.episodes ?? [])
    .map((s) => epBySlug.get(s)!)
    .filter(Boolean)
    .sort((a, b) => a.date.localeCompare(b.date));

/** Sözlük maddeleri: ES'in tek kavramlık, kısa bölümleri. */
export const dictionaryEntries = () =>
  byShow('es')
    .filter((e) => e.durationSec <= 6 * 60 && e.title.split(/\s+/).length <= 4)
    .sort((a, b) => a.title.localeCompare(b.title, 'tr'));

// ── İstatistikler ────────────────────────────────────────────
export const stats = {
  total: episodes.length,
  es: byShow('es').length,
  kds: byShow('kds').length,
  guests: guests.length,
  series: seriesList.length,
  topics: topics.length,
  totalSeconds: episodes.reduce((a, e) => a + e.durationSec, 0),
  get totalHours() { return Math.round(this.totalSeconds / 3600); },
  firstYear: new Date(episodes[episodes.length - 1]?.date ?? Date.now()).getUTCFullYear(),
  lastYear: new Date(episodes[0]?.date ?? Date.now()).getUTCFullYear(),
};

/** Takımyıldız adasına gidecek küçültülmüş veri (istemciye inen yük). */
export function constellationPayload() {
  return {
    bounds,
    topics: topics.map((t) => ({ id: t.id, name: t.name, count: t.count, center: t.center })),
    nodes: nodes.map((n) => ({
      s: n.slug,
      t: n.title,
      w: n.show,
      k: n.topic,
      p: n.pos,
      r: n.size,
      d: n.durationSec,
      y: n.date.slice(0, 4),
    })),
    links: links.map((l) => [l.source, l.target, l.kind] as const),
  };
}
