import type { APIRoute } from 'astro';
import { episodes, topics, guests, seriesList } from '../lib/data';
import { SITE } from '../lib/site';
import { GAMES } from '../games/catalog';

/** Statik sayfalar; oyunlar kendi rotalarıyla ayrıca eklenir. */
const STATIC: { path: string; priority: number; freq: string }[] = [
  { path: '/', priority: 1.0, freq: 'daily' },
  { path: '/uzay', priority: 0.9, freq: 'daily' },
  { path: '/sozluk', priority: 0.9, freq: 'weekly' },
  { path: '/sohbetler', priority: 0.9, freq: 'weekly' },
  { path: '/kesif', priority: 0.7, freq: 'monthly' },
  { path: '/hakkinda', priority: 0.5, freq: 'monthly' },
  { path: '/iletisim', priority: 0.4, freq: 'yearly' },
];

export const GET: APIRoute = () => {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const newest = episodes[0]?.date?.slice(0, 10) ?? new Date().toISOString().slice(0, 10);

  const urls = [
    ...STATIC.map((s) => ({ loc: s.path, lastmod: newest, freq: s.freq, pri: s.priority })),
    ...episodes.map((e) => ({
      loc: `/bolum/${e.slug}`, lastmod: e.date.slice(0, 10), freq: 'yearly', pri: 0.8,
    })),
    ...topics.map((t) => ({ loc: `/konu/${t.id}`, lastmod: newest, freq: 'weekly', pri: 0.6 })),
    ...guests.map((g) => ({ loc: `/konuk/${g.slug}`, lastmod: newest, freq: 'monthly', pri: 0.6 })),
    ...seriesList.map((s) => ({ loc: `/seri/${s.slug}`, lastmod: newest, freq: 'monthly', pri: 0.6 })),
    ...GAMES.map((g) => ({ loc: `/kesif/${g.key}`, lastmod: newest, freq: 'monthly', pri: 0.5 })),
  ];

  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls
      .map(
        (u) =>
          `  <url>\n` +
          `    <loc>${esc(SITE.url + u.loc)}</loc>\n` +
          `    <lastmod>${u.lastmod}</lastmod>\n` +
          `    <changefreq>${u.freq}</changefreq>\n` +
          `    <priority>${u.pri.toFixed(1)}</priority>\n` +
          `  </url>`
      )
      .join('\n') +
    `\n</urlset>\n`;

  return new Response(body, {
    headers: { 'content-type': 'application/xml; charset=utf-8' },
  });
};
