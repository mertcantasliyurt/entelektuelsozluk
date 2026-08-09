/**
 * RSS gözcüsü — zamanlanmış Cloudflare Worker.
 *
 * Her gün akışları kontrol eder; yeni bölüm varsa Pages dağıtım kancasını
 * tetikler, Astro yeniden derlenir ve harita tazelenir. Değişiklik yoksa
 * hiçbir şey çalışmaz — gereksiz build maliyeti oluşmaz.
 *
 * Gerekli bağlar (wrangler.toml / panel):
 *   KV  STATE               son görülen bölüm kimliklerini tutar
 *   VAR DEPLOY_HOOK_URL     Pages → Settings → Builds → Deploy hook adresi
 */

interface Env {
  STATE: KVNamespace;
  DEPLOY_HOOK_URL?: string;
}

const FEEDS = [
  { id: 'es', url: 'https://anchor.fm/s/cdc4e780/podcast/rss' },
  { id: 'kds', url: 'https://anchor.fm/s/14bbe900/podcast/rss' },
];

const KEY = 'feeds:last-seen';

const unwrap = (s: string) => s.replace(/<!\[CDATA\[|\]\]>/g, '').trim();

/** Akıştaki en yeni bölümün kimliğini ve başlığını döndürür. */
async function newestOf(url: string): Promise<{ guid: string; title: string } | null> {
  const res = await fetch(url, {
    headers: { 'user-agent': 'entelektuelsozluk.com rss-watcher' },
    cf: { cacheTtl: 0, cacheEverything: false },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  const xml = await res.text();
  const first = xml.split('<item>')[1];
  if (!first) return null;

  const raw =
    first.match(/<guid[^>]*>([\s\S]*?)<\/guid>/)?.[1] ??
    first.match(/<enclosure[^>]*url="([^"]+)"/)?.[1];
  if (!raw) return null;

  return {
    guid: unwrap(raw),
    title: unwrap(first.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? ''),
  };
}

interface Survey {
  changed: string[];
  next: Record<string, string>;
  lines: string[];
}

/** Akışları okur ve neyin değiştiğini raporlar. Yan etkisi yoktur. */
async function survey(env: Env): Promise<Survey> {
  const previous = JSON.parse((await env.STATE.get(KEY)) ?? '{}') as Record<string, string>;
  const next: Record<string, string> = { ...previous };
  const changed: string[] = [];
  const lines: string[] = [];

  for (const feed of FEEDS) {
    try {
      const newest = await newestOf(feed.url);
      if (!newest) { lines.push(`${feed.id}: bölüm bulunamadı`); continue; }

      if (previous[feed.id] !== newest.guid) {
        changed.push(feed.id);
        lines.push(`${feed.id}: YENİ — ${newest.title.slice(0, 70)}`);
      } else {
        lines.push(`${feed.id}: değişiklik yok`);
      }
      next[feed.id] = newest.guid;
    } catch (err) {
      // Bir akış erişilemezse diğerini kontrol etmeye devam et.
      lines.push(`${feed.id}: HATA — ${(err as Error).message}`);
    }
  }

  return { changed, next, lines };
}

/** Gerekiyorsa dağıtımı tetikler ve durumu ilerletir. */
async function run(env: Env): Promise<string> {
  const { changed, next, lines } = await survey(env);

  if (changed.length === 0) {
    lines.push('Dağıtım tetiklenmedi.');
    return lines.join('\n');
  }

  if (!env.DEPLOY_HOOK_URL) {
    lines.push('DEPLOY_HOOK_URL tanımlı değil — dağıtım tetiklenemedi.');
    return lines.join('\n');
  }

  const hook = await fetch(env.DEPLOY_HOOK_URL, { method: 'POST' });
  if (!hook.ok) {
    // Durum yazılmaz: bir sonraki çalıştırma aynı bölümü yeniden dener.
    lines.push(`Dağıtım kancası başarısız: HTTP ${hook.status}. Sonraki çalıştırmada yeniden denenecek.`);
    return lines.join('\n');
  }

  await env.STATE.put(KEY, JSON.stringify(next));
  lines.push(`Dağıtım tetiklendi (${changed.join(', ')}).`);
  return lines.join('\n');
}

const text = (body: string, status = 200) =>
  new Response(body, { status, headers: { 'content-type': 'text/plain; charset=utf-8' } });

export default {
  async scheduled(_event: ScheduledEvent, env: Env, ctx: ExecutionContext) {
    ctx.waitUntil(run(env).then((r) => console.log(r)));
  },

  /** Elle kontrol ve tetikleme. */
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/check') {
      const { lines, changed } = await survey(env);
      return text([...lines, changed.length ? `Değişen: ${changed.join(', ')}` : 'Her şey güncel.'].join('\n'));
    }

    if (url.pathname === '/run' && request.method === 'POST') {
      return text(await run(env));
    }

    return text(
      'RSS gözcüsü çalışıyor.\n' +
      '  GET  /check   akışları kontrol eder, dağıtım tetiklemez\n' +
      '  POST /run     kontrol eder ve gerekiyorsa dağıtımı tetikler\n'
    );
  },
};
