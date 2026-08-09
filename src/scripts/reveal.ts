/**
 * Kaydırmayla açığa çıkarma ve satır satır başlık animasyonları.
 *
 * Hareket bütçesi: aynı anda en fazla iki hareket katmanı olsun diye
 * burada yalnızca opaklık ve kaydırma kullanılır — parallax, eğilme veya
 * imleç efekti yok. Öge bir kez göründükten sonra gözlem bırakılır.
 */

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');

let observer: IntersectionObserver | null = null;

function reveal(el: Element) {
  el.classList.add('in');
}

function setupObserver() {
  observer?.disconnect();

  if (REDUCED.matches) {
    document.querySelectorAll('.reveal, .reveal-lines').forEach(reveal);
    return;
  }

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        reveal(entry.target);
        observer!.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.06 }
  );

  document.querySelectorAll<HTMLElement>('.reveal, .reveal-lines').forEach((el, i) => {
    // Aynı kapsayıcıdaki kardeşler sırayla gelsin; gecikme kademeli ama kısa.
    if (!el.style.getPropertyValue('--reveal-delay')) {
      const group = el.closest('[data-stagger]');
      if (group) {
        const sibs = [...group.querySelectorAll('.reveal, .reveal-lines')];
        el.style.setProperty('--reveal-delay', `${Math.min(sibs.indexOf(el), 8) * 70}ms`);
      }
    }
    // Ekranın üst kısmında zaten görünen ögeleri hemen aç.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9) {
      el.style.setProperty('--reveal-delay', `${Math.min(i, 6) * 60}ms`);
      requestAnimationFrame(() => reveal(el));
      return;
    }
    observer!.observe(el);
  });
}

/** Başlıkları satırlara bölerek her satırı ayrı ayrı yukarı kaydırır. */
function splitLines() {
  if (REDUCED.matches) return;

  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    if (el.dataset.splitDone) return;

    const words = (el.textContent ?? '').trim().split(/\s+/);
    if (!words.length) return;

    el.textContent = '';
    const probe = document.createElement('span');
    probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap';

    // Kelimeleri tek tek ekleyip satır kırılmasının nerede olduğunu ölç.
    const spans = words.map((w) => {
      const s = document.createElement('span');
      s.textContent = w;
      s.style.display = 'inline-block';
      el.append(s, document.createTextNode(' '));
      return s;
    });

    const lines: string[][] = [];
    let lastTop: number | null = null;
    spans.forEach((s, i) => {
      const top = s.offsetTop;
      if (lastTop === null || Math.abs(top - lastTop) > 2) { lines.push([]); lastTop = top; }
      lines[lines.length - 1].push(words[i]);
    });
    probe.remove();

    el.textContent = '';
    el.classList.add('reveal-lines');
    lines.forEach((line, i) => {
      const outer = document.createElement('span');
      outer.className = 'line';
      const inner = document.createElement('span');
      inner.className = 'line-inner';
      inner.style.setProperty('--line-delay', `${i * 85}ms`);
      inner.textContent = line.join(' ');
      outer.append(inner);
      el.append(outer);
    });
    el.dataset.splitDone = '1';
  });
}

function init() {
  splitLines();
  setupObserver();
}

document.addEventListener('astro:page-load', init);
REDUCED.addEventListener('change', init);

// Yeniden düzenlenen satırlar bozulmasın diye pencere genişliği değişince
// bölme sıfırlanmaz; yalnızca gözlemci tazelenir.
let rt: number;
window.addEventListener('resize', () => {
  clearTimeout(rt);
  rt = window.setTimeout(setupObserver, 200);
});
