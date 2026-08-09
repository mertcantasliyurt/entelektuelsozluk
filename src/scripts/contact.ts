/**
 * İletişim formu.
 *
 * Kural: kullanıcıya asla yalan söyleme. Uç nokta yapılandırılmamışsa
 * "gönderildi" demez; doğrudan e-posta bağlantısı sunar. (Eski sitede
 * form hiçbir mesajı iletmediği hâlde başarı ekranı gösteriyordu.)
 */

const MAIL = 'entelektuelsozlukpodcast@gmail.com';

function setError(input: HTMLInputElement | HTMLTextAreaElement, msg: string) {
  input.setAttribute('aria-invalid', String(Boolean(msg)));
  const el = document.querySelector<HTMLElement>(`[data-err-for="${input.id}"]`);
  if (el) el.textContent = msg;
}

function validate(form: HTMLFormElement): boolean {
  let ok = true;
  const name = form.querySelector<HTMLInputElement>('#cName')!;
  const email = form.querySelector<HTMLInputElement>('#cEmail')!;
  const message = form.querySelector<HTMLTextAreaElement>('#cMessage')!;

  setError(name, ''); setError(email, ''); setError(message, '');

  if (name.value.trim().length < 2) { setError(name, 'Adınızı yazın.'); ok = false; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
    setError(email, 'Geçerli bir e-posta adresi girin.'); ok = false;
  }
  if (message.value.trim().length < 10) {
    setError(message, 'Mesajınız en az 10 karakter olmalı.'); ok = false;
  }

  if (!ok) form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  return ok;
}

/** Uç nokta kapalıysa mesajı kaybetmeden e-posta istemcisine aktar. */
function mailtoFallback(form: HTMLFormElement): string {
  const get = (n: string) => (form.querySelector<HTMLInputElement>(`[name="${n}"]`)?.value ?? '').trim();
  const subject = `[${get('subject') || 'Genel'}] ${get('name')}`;
  const body = `${get('message')}\n\n— ${get('name')} <${get('email')}>`;
  return `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function bind() {
  const form = document.getElementById('contactForm') as HTMLFormElement | null;
  if (!form || form.dataset.bound) return;
  form.dataset.bound = '1';

  const status = document.getElementById('cStatus')!;
  const submit = document.getElementById('cSubmit') as HTMLButtonElement;

  // Alan düzeltilince hata mesajı hemen kalksın.
  form.querySelectorAll<HTMLInputElement>('input, textarea').forEach((el) => {
    el.addEventListener('input', () => {
      if (el.getAttribute('aria-invalid') === 'true') setError(el, '');
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validate(form)) return;

    submit.disabled = true;
    const original = submit.textContent;
    submit.textContent = 'Gönderiliyor…';
    status.textContent = '';
    status.removeAttribute('data-tone');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form) as any)),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok) {
        form.innerHTML =
          '<div class="cf-done">' +
          '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">' +
          '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.6 2.6L16 9.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '<h2>Mesajınız iletildi</h2>' +
          '<p>En kısa sürede dönüş yapacağız. Teşekkürler.</p>' +
          '</div>';
        return;
      }

      if (res.status === 503 && data.code === 'not_configured') {
        // Dürüst davran: sunucu gönderemiyor, mesajı e-posta istemcisine taşı.
        status.dataset.tone = 'err';
        status.innerHTML =
          `Sunucu üzerinden gönderim şu an kapalı. ` +
          `<a href="${mailtoFallback(form)}">E-posta ile göndermek için tıklayın</a> ` +
          `— mesajınız hazır olarak açılır.`;
      } else {
        status.dataset.tone = 'err';
        status.textContent = data.error ?? 'Gönderilemedi. Lütfen tekrar deneyin.';
      }
    } catch {
      status.dataset.tone = 'err';
      status.innerHTML =
        `Bağlantı kurulamadı. <a href="${mailtoFallback(form)}">E-posta ile gönderin</a>.`;
    } finally {
      submit.disabled = false;
      submit.textContent = original;
    }
  });
}

document.addEventListener('astro:page-load', bind);
