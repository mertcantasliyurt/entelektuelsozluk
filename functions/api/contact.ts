/**
 * İletişim ve bülten uç noktası — Cloudflare Pages Function.
 *
 * Statik siteyle birlikte çalışır: /api/contact adresine POST edilir.
 *
 * Gereken ayarlar (Cloudflare Pages → Settings → Environment variables):
 *   RESEND_API_KEY   Resend API anahtarı (e-posta gönderimi için)
 *   CONTACT_TO       Mesajların düşeceği adres (varsayılan: aşağıdaki sabit)
 *   CONTACT_FROM     Gönderen adres; alan adı Resend'de doğrulanmış olmalı
 *
 * Anahtar tanımlı değilse uç nokta 503 döner ve arayüz kullanıcıya
 * doğrudan e-posta bağlantısı gösterir. Eski sitedeki gibi "gönderildi"
 * deyip mesajı sessizce düşürmez.
 */

interface Env {
  RESEND_API_KEY?: string;
  CONTACT_TO?: string;
  CONTACT_FROM?: string;
  SUBSCRIBERS?: KVNamespace;
}

const DEFAULT_TO = 'entelektuelsozlukpodcast@gmail.com';
const MAX = { name: 120, email: 200, subject: 160, message: 5000 };

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
}

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
}

const emailOk = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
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

  if (!emailOk(email)) {
    return json({ ok: false, error: 'Geçerli bir e-posta adresi girin.' }, 400);
  }

  // ── Bülten kaydı ──
  if (type === 'newsletter') {
    if (!env.SUBSCRIBERS) {
      return json({
        ok: false,
        code: 'not_configured',
        error: 'Bülten kaydı henüz açık değil.',
      }, 503);
    }
    await env.SUBSCRIBERS.put(`sub:${email.toLowerCase()}`, JSON.stringify({
      email,
      at: new Date().toISOString(),
      ref: request.headers.get('referer') ?? '',
    }));
    return json({ ok: true, message: 'Kaydınız alındı.' });
  }

  // ── İletişim mesajı ──
  const name = (body.name ?? '').trim().slice(0, MAX.name);
  const subject = (body.subject ?? 'Genel').trim().slice(0, MAX.subject);
  const message = (body.message ?? '').trim().slice(0, MAX.message);

  if (name.length < 2) return json({ ok: false, error: 'Adınızı yazın.' }, 400);
  if (message.length < 10) return json({ ok: false, error: 'Mesajınız çok kısa.' }, 400);

  if (!env.RESEND_API_KEY) {
    return json({
      ok: false,
      code: 'not_configured',
      error: 'Form gönderimi henüz yapılandırılmadı.',
    }, 503);
  }

  const to = env.CONTACT_TO ?? DEFAULT_TO;
  const from = env.CONTACT_FROM ?? 'Düşünce Uzayı <site@entelektuelsozluk.com>';

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${env.RESEND_API_KEY}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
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
    const detail = await res.text().catch(() => '');
    console.error('Resend hatası', res.status, detail);
    return json({ ok: false, error: 'Mesaj gönderilemedi. Lütfen e-posta ile yazın.' }, 502);
  }

  return json({ ok: true, message: 'Mesajınız iletildi.' });
};

/** GET ile açılırsa ne olduğunu söyle — sessiz 404'ten iyidir. */
export const onRequestGet: PagesFunction<Env> = async () =>
  new Response('Bu uç nokta yalnızca POST kabul eder.', {
    status: 405,
    headers: { allow: 'POST', 'content-type': 'text/plain; charset=utf-8' },
  });
