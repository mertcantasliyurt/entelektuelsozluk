/**
 * Paylaşım: yerel paylaşım penceresi varsa onu kullanır, yoksa panoya kopyalar.
 * Oynatıcı o bölümü çalıyorsa bağlantıya zaman damgası eklenir.
 */

function currentTimestamp(slug: string): number {
  const player = (window as any).__uzayPlayer;
  const audio = document.getElementById('audio') as HTMLAudioElement | null;
  if (!player || !audio) return 0;
  if (player.current?.slug !== slug) return 0;
  const t = Math.floor(audio.currentTime);
  return t > 5 ? t : 0;
}

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Pano izni yoksa geçici bir alan üzerinden kopyala.
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;opacity:0';
    document.body.append(ta);
    ta.select();
    const ok = document.execCommand?.('copy') ?? false;
    ta.remove();
    return ok;
  }
}

function toast(msg: string) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  window.clearTimeout((el as any)._t);
  (el as any)._t = window.setTimeout(() => el.classList.remove('show'), 2600);
}

function bind() {
  document.querySelectorAll<HTMLElement>('[data-share-url]').forEach((btn) => {
    if (btn.dataset.shareBound) return;
    btn.dataset.shareBound = '1';

    btn.addEventListener('click', async () => {
      const base = btn.dataset.shareUrl!;
      const title = btn.dataset.shareTitle ?? document.title;
      const slug = base.split('/').pop() ?? '';
      const t = currentTimestamp(slug);
      const url = t > 0 ? `${base}?t=${t}` : base;

      if (navigator.share) {
        try {
          await navigator.share({ title, url });
          return;
        } catch (err) {
          // Kullanıcı vazgeçtiyse sessizce çık; başka hatada kopyalamaya düş.
          if ((err as Error)?.name === 'AbortError') return;
        }
      }

      const ok = await copy(url);
      toast(ok
        ? (t > 0 ? `Bağlantı kopyalandı (${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')} konumundan)` : 'Bağlantı kopyalandı')
        : 'Kopyalanamadı — bağlantıyı adres çubuğundan alabilirsiniz');
    });
  });
}

document.addEventListener('astro:page-load', bind);
