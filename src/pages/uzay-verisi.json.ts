import type { APIRoute } from 'astro';
import { constellationPayload } from '../lib/data';

/**
 * Takımyıldız yerleşimi ayrı bir dosya olarak sunulur.
 *
 * Hem ana sayfa hem /uzay aynı veriyi kullanıyor; gömülü olduğunda her iki
 * sayfaya ~110 KB ekliyordu. Ayrı dosya olarak bir kez indirilip
 * önbelleklenir ve iki rota arasında paylaşılır.
 */
export const GET: APIRoute = () =>
  new Response(JSON.stringify(constellationPayload()), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=3600',
    },
  });
