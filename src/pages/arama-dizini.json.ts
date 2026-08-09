import type { APIRoute } from 'astro';
import { episodes, nodes, guests, seriesList, topics } from '../lib/data';
import { clockDuration, trLower } from '../lib/text.mjs';

/**
 * Arama dizini ayrı bir dosya olarak sunulur.
 *
 * Daha önce her sayfaya gömülüydü ve sayfa başına ~60 KB ekliyordu.
 * Artık yalnızca arama ilk kez açıldığında (ya da tarayıcı boştayken)
 * indirilir ve tarayıcı tarafından uzun süre önbelleklenir.
 */
export const GET: APIRoute = () => {
  const topicOf = new Map(nodes.map((n) => [n.slug, n.topic]));

  const rows = [
    ...episodes.map((e) => ({
      t: e.title,
      q: trLower(`${e.title} ${e.excerpt}`),
      u: `/bolum/${e.slug}`,
      k: e.show === 'es' ? 'Sözlük' : 'Sohbet',
      m: clockDuration(e.durationSec),
    })),
    ...guests.map((g) => ({
      t: g.name, q: trLower(g.name), u: `/konuk/${g.slug}`,
      k: g.role === 'es-sunucu' ? 'Düzenli ses' : 'Konuk', m: `${g.count} bölüm`,
    })),
    ...seriesList.map((s) => ({
      t: s.title, q: trLower(s.title), u: `/seri/${s.slug}`, k: 'Seri', m: `${s.count} bölüm`,
    })),
    ...topics.map((t) => ({
      t: t.name, q: trLower(`${t.name} ${t.blurb}`), u: `/konu/${t.id}`, k: 'Küme', m: `${t.count} bölüm`,
    })),
  ];

  return new Response(JSON.stringify(rows), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=3600',
    },
  });
};
