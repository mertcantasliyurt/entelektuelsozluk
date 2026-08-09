/**
 * Üst çubuk davranışı: kaydırma durumu, mobil menü, arama kısayolu.
 * Çubuk transition:persist ile korunduğu için dinleyiciler bir kez bağlanır.
 */

let bound = false;

function bindOnce() {
  if (bound) return;
  bound = true;

  // ── Kaydırma durumu ──
  let lastY = window.scrollY;
  let ticking = false;

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      document.body.classList.toggle('scrolled', y > 12);

      // Menü açıkken çubuğu gizleme.
      const menuOpen = document.getElementById('navToggle')?.getAttribute('aria-expanded') === 'true';
      const goingDown = y > lastY && y > 220;
      document.body.classList.toggle('nav-hidden', goingDown && !menuOpen);

      lastY = y;
      ticking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ── Mobil menü ──
  const toggle = document.getElementById('navToggle');
  const panel = document.getElementById('mobileNav');

  const setMenu = (open: boolean) => {
    if (!toggle || !panel) return;
    toggle.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      panel.querySelectorAll<HTMLElement>('.mn-link').forEach((el, i) => {
        el.style.setProperty('--i', String(i));
      });
      panel.querySelector<HTMLAnchorElement>('.mn-link')?.focus();
    }
  };

  toggle?.addEventListener('click', () => {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') setMenu(false);
  });

  // Gezinme tamamlanınca menü kapanır ve çubuk geri gelir.
  document.addEventListener('astro:after-swap', () => {
    setMenu(false);
    document.body.classList.remove('nav-hidden');
  });

  // ── Arama ──
  const openSearch = () => document.dispatchEvent(new CustomEvent('uzay:search-open'));
  document.getElementById('searchOpen')?.addEventListener('click', openSearch);

  document.addEventListener('keydown', (e) => {
    const el = document.activeElement;
    const typing = el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement
      || (el as HTMLElement)?.isContentEditable;
    if (typing) return;

    if (e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
      e.preventDefault();
      openSearch();
    }
  });
}

document.addEventListener('astro:page-load', bindOnce);
