/**
 * Site Worker'ı — statik varlıkları sunar, tek API rotasını karşılar.
 *
 * Neden Pages değil de Worker: alan adı Cloudflare'de "Worker özel alan adı"
 * olarak bağlı. Bağlamayı tek bir PUT ile başka bir Worker'a çevirmek
 * mümkün; DNS kaydına dokunmak gerekmiyor, dolayısıyla kesinti olmuyor.
 *
 * Statik varlıklar ASSETS bağı üzerinden gelir; dist/_headers ve
 * dist/_redirects dosyaları Workers tarafından doğrudan uygulanır.
 */

interface Env {
  ASSETS: Fetcher;
  RESEND_API_KEY?: string;
  CONTACT_TO?: string;
  CONTACT_FROM?: string;
  SUBSCRIBERS?: KVNamespace;
}

const DEFAULT_TO = 'entelektuelsozlukpodcast@gmail.com';
const MAX = { name: 120, email: 200, subject: 160, message: 5000 };

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));

const emailOk = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);

/**
 * İletişim ve bülten uç noktası.
 *
 * Anahtar tanımlı değilse 503 + not_configured döner; arayüz bunu görüp
 * kullanıcıya doğrudan e-posta bağlantısı sunar. "Gönderildi" deyip mesajı
 * sessizce düşürmez.
 */
async function handleContact(request: Request, env: Env): Promise<Response> {
  if (request.method !== 'POST') {
    return new Response('Bu uç nokta yalnızca POST kabul eder.', {
      status: 405,
      headers: { allow: 'POST', 'content-type': 'text/plain; charset=utf-8' },
    });
  }

  let body: Record<string, string>;
  try {
    const ct = request.headers.get('content-type') ?? '';
    body = ct.includes('application/json')
      ? await request.json()
      : Object.fromEntries((await request.formData()) as any);
  } catch {
    return json({ ok: false, error: 'Form verisi okunamadı.' }, 400);
  }

  // Bal küpü: gerçek kullanıcı bu alanı görmez, bot doldurur.
  if (body.website) return json({ ok: true });

  const type = body.type === 'newsletter' ? 'newsletter' : 'contact';
  const email = (body.email ?? '').trim().slice(0, MAX.email);
  if (!emailOk(email)) return json({ ok: false, error: 'Geçerli bir e-posta adresi girin.' }, 400);

  if (type === 'newsletter') {
    if (!env.SUBSCRIBERS) {
      return json({ ok: false, code: 'not_configured', error: 'Bülten kaydı henüz açık değil.' }, 503);
    }
    await env.SUBSCRIBERS.put(`sub:${email.toLowerCase()}`, JSON.stringify({
      email, at: new Date().toISOString(), ref: request.headers.get('referer') ?? '',
    }));
    return json({ ok: true, message: 'Kaydınız alındı.' });
  }

  const name = (body.name ?? '').trim().slice(0, MAX.name);
  const subject = (body.subject ?? 'Genel').trim().slice(0, MAX.subject);
  const message = (body.message ?? '').trim().slice(0, MAX.message);

  if (name.length < 2) return json({ ok: false, error: 'Adınızı yazın.' }, 400);
  if (message.length < 10) return json({ ok: false, error: 'Mesajınız çok kısa.' }, 400);

  if (!env.RESEND_API_KEY) {
    return json({ ok: false, code: 'not_configured', error: 'Form gönderimi henüz yapılandırılmadı.' }, 503);
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from: env.CONTACT_FROM ?? 'Entelektüel Sözlük <site@entelektuelsozluk.com>',
      to: [env.CONTACT_TO ?? DEFAULT_TO],
      reply_to: email,
      subject: `[${subject}] ${name}`,
      html:
        `<p><strong>Gönderen:</strong> ${esc(name)} &lt;${esc(email)}&gt;</p>` +
        `<p><strong>Konu:</strong> ${esc(subject)}</p><hr>` +
        `<p style="white-space:pre-wrap">${esc(message)}</p>`,
      text: `Gönderen: ${name} <${email}>\nKonu: ${subject}\n\n${message}`,
    }),
  });

  if (!res.ok) {
    console.error('Resend hatası', res.status, await res.text().catch(() => ''));
    return json({ ok: false, error: 'Mesaj gönderilemedi. Lütfen e-posta ile yazın.' }, 502);
  }

  return json({ ok: true, message: 'Mesajınız iletildi.' });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact') return handleContact(request, env);

    // Geri kalan her şey statik varlık: yönlendirmeler ve başlıklar
    // dist/_redirects ile dist/_headers üzerinden Workers tarafından uygulanır.
    return env.ASSETS.fetch(request);
  },
};
