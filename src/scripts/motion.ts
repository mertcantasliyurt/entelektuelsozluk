/**
 * Hareket motoru.
 *
 * Tek bir requestAnimationFrame döngüsü var; her etki oradan besleniyor.
 * Ayrı ayrı döngüler kurmak yerine tek döngü kullanmak, hem kare bütçesini
 * ölçülebilir kılıyor hem de hareketlerin birbiriyle senkron kalmasını
 * sağlıyor — sitenin "tek fizik" hissi buradan geliyor.
 *
 * Kaydırma yerel bırakıldı: transform tabanlı yumuşak kaydırma
 * position:fixed'i bozuyor, klavye ve mobil ivmeyi zayıflatıyor. Bunun
 * yerine kaydırma *hızını* okuyup tipografiye aktarıyoruz — kinetik his
 * korunuyor, erişilebilirlik bozulmuyor.
 */

const REDUCED = matchMedia('(prefers-reduced-motion: reduce)');
const FINE = matchMedia('(pointer: fine)');

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

// ── Tek döngü ────────────────────────────────────────────────
type Task = (dt: number) => void;
const tasks = new Set<Task>();
let raf = 0;
let last = 0;

function loop(now: number) {
  raf = requestAnimationFrame(loop);
  const dt = Math.min(64, now - last) || 16;
  last = now;
  for (const t of tasks) t(dt);
}

function startLoop() {
  if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
}
function stopLoop() {
  if (raf && tasks.size === 0) { cancelAnimationFrame(raf); raf = 0; }
}
function addTask(t: Task) { tasks.add(t); startLoop(); return () => { tasks.delete(t); stopLoop(); }; }

// ── 1. Kaydırma hızı → eğilme ────────────────────────────────
/**
 * Kaydırma hızını yumuşatıp `--skew` değişkenine yazar.
 * .skew taşıyan her blok bu değeri okur; sayfa hızlandığında yazı
 * hafifçe yatar, durduğunda yerine oturur.
 */
function scrollSkew() {
  const targets = [...document.querySelectorAll<HTMLElement>('.skew')];
  if (!targets.length || REDUCED.matches) return () => {};

  let prev = window.scrollY;
  let velocity = 0;
  let smooth = 0;

  return addTask(() => {
    const y = window.scrollY;
    velocity = y - prev;
    prev = y;

    // Hız yumuşatılır; ham değer titrek görünür.
    smooth = lerp(smooth, clamp(velocity * 0.06, -4.5, 4.5), 0.12);
    const skew = Math.abs(smooth) < 0.012 ? 0 : smooth;

    for (const el of targets) {
      el.style.setProperty('--skew', `${skew.toFixed(3)}deg`);
    }
  });
}

// ── 2. İmleç alanı ───────────────────────────────────────────
/**
 * İmlece yaklaşan kelimeler ondan kaçar. Yalnızca fare olan
 * cihazlarda ve yalnızca görünür ögeler için çalışır.
 */
function cursorField() {
  if (!FINE.matches || REDUCED.matches) return () => {};

  const nodes = [...document.querySelectorAll<HTMLElement>('.magnet')];
  if (!nodes.length) return () => {};

  const RADIUS = 190;
  const STRENGTH = 26;

  const state = nodes.map((el) => ({ el, x: 0, y: 0, tx: 0, ty: 0, box: el.getBoundingClientRect() }));
  let px = -9999, py = -9999;
  let dirty = true;

  const onMove = (e: PointerEvent) => { px = e.clientX; py = e.clientY; };
  const onScroll = () => { dirty = true; };
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  const stop = addTask(() => {
    if (dirty) {
      for (const s of state) s.box = s.el.getBoundingClientRect();
      dirty = false;
    }

    for (const s of state) {
      const { box } = s;
      // Ekran dışındakiler hesaplanmaz.
      if (box.bottom < -200 || box.top > innerHeight + 200) { s.tx = 0; s.ty = 0; }
      else {
        const cx = box.left + box.width / 2;
        const cy = box.top + box.height / 2;
        const dx = cx - px;
        const dy = cy - py;
        const dist = Math.hypot(dx, dy);

        if (dist < RADIUS && dist > 0.001) {
          const force = (1 - dist / RADIUS) ** 2;
          s.tx = (dx / dist) * force * STRENGTH;
          s.ty = (dy / dist) * force * STRENGTH * 0.55;
        } else { s.tx = 0; s.ty = 0; }
      }

      s.x = lerp(s.x, s.tx, 0.1);
      s.y = lerp(s.y, s.ty, 0.1);

      if (Math.abs(s.x) < 0.02 && Math.abs(s.y) < 0.02) {
        s.el.style.removeProperty('--mx');
        s.el.style.removeProperty('--my');
      } else {
        s.el.style.setProperty('--mx', `${s.x.toFixed(2)}px`);
        s.el.style.setProperty('--my', `${s.y.toFixed(2)}px`);
      }
    }
  });

  return () => {
    stop();
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
  };
}

// ── 3. Sürekli sürüklenme şeridi ─────────────────────────────
/**
 * Yatay olarak hiç durmadan akan kelime şeridi. Kaydırma hızı
 * akışın yönünü ve hızını değiştirir — sayfa durunca yavaşça
 * kendi temposuna döner.
 */
function driftBands() {
  const bands = [...document.querySelectorAll<HTMLElement>('[data-drift]')];
  if (!bands.length) return () => {};

  const items = bands.map((band) => {
    const track = band.querySelector<HTMLElement>('.drift-track');
    if (!track) return null;
    // Kesintisiz akış için içerik iki kez basılır; yarısı kadar kayınca başa döner.
    const base = Number(band.dataset.drift) || 0.03;
    return { band, track, x: 0, width: track.scrollWidth / 2, base };
  }).filter(Boolean) as { band: HTMLElement; track: HTMLElement; x: number; width: number; base: number }[];

  if (!items.length || REDUCED.matches) return () => {};

  let prev = window.scrollY;
  let boost = 0;

  const onResize = () => { for (const it of items) it.width = it.track.scrollWidth / 2; };
  window.addEventListener('resize', onResize);

  const stop = addTask((dt) => {
    const y = window.scrollY;
    boost = lerp(boost, clamp((y - prev) * 0.35, -26, 26), 0.08);
    prev = y;

    for (const it of items) {
      it.x -= (it.base * dt + boost * 0.25);
      if (it.width > 0) {
        // Modulo ile sar: uzun oturumlarda sayı büyümesin.
        it.x = ((it.x % it.width) + it.width) % it.width - it.width;
      }
      it.track.style.transform = `translate3d(${it.x.toFixed(2)}px,0,0)`;
    }
  });

  return () => { stop(); window.removeEventListener('resize', onResize); };
}

// ── 4. Görünüre girince açılma ───────────────────────────────
/**
 * .rise, .line, .char, .draw taşıyan ögeler görünür olunca açılır.
 * Bir kez açılan bırakılır — geri kapanma yok, sayfa huzursuz olmasın.
 */
let io: IntersectionObserver | null = null;

function reveals() {
  io?.disconnect();

  const nodes = document.querySelectorAll<HTMLElement>('[data-reveal], .rise, .draw, .split');
  if (REDUCED.matches) { nodes.forEach((n) => n.classList.add('in')); return; }

  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('in');
        io!.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.04 }
  );

  nodes.forEach((n, i) => {
    // Ekranın üstünde zaten duranlar beklemeden açılır.
    if (n.getBoundingClientRect().top < innerHeight * 0.92) {
      setTimeout(() => n.classList.add('in'), Math.min(i, 6) * 70);
    } else io!.observe(n);
  });
}

// ── 5. Metni satır ve harflere bölme ─────────────────────────
/**
 * data-split="line" → satır satır maskeyle açılır
 * data-split="char" → harf harf açılır (yalnızca kısa jestler için)
 *
 * Ekran okuyucu bölünmüş metni harf harf okumasın diye kapsayıcıya
 * aria-label olarak özgün metin yazılır.
 */
function split() {
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    if (el.dataset.splitDone) return;

    const mode = el.dataset.split || 'line';
    const text = (el.textContent ?? '').trim();
    if (!text) return;

    el.setAttribute('aria-label', text);
    el.dataset.splitDone = '1';

    if (REDUCED.matches) { el.classList.add('in'); return; }

    if (mode === 'char') {
      el.textContent = '';
      const frag = document.createDocumentFragment();
      [...text].forEach((ch, i) => {
        if (ch === ' ') { frag.append(document.createTextNode(' ')); return; }
        const s = document.createElement('span');
        s.className = 'char';
        s.setAttribute('aria-hidden', 'true');
        s.style.setProperty('--delay', `${i * 26}ms`);
        s.textContent = ch;
        frag.append(s);
      });
      el.append(frag);
      el.classList.add('split');
      return;
    }

    // Satır modunda kelimeler önce yerleştirilir, sonra hangi satıra
    // düştükleri ölçülür — kırılma noktası tarayıcıdan öğrenilir.
    const words = text.split(/\s+/);
    el.textContent = '';
    const probes = words.map((w) => {
      const s = document.createElement('span');
      s.textContent = w;
      s.style.display = 'inline-block';
      el.append(s, document.createTextNode(' '));
      return s;
    });

    const lines: string[][] = [];
    let lastTop: number | null = null;
    probes.forEach((s, i) => {
      const top = s.offsetTop;
      if (lastTop === null || Math.abs(top - lastTop) > 3) { lines.push([]); lastTop = top; }
      lines[lines.length - 1].push(words[i]);
    });

    el.textContent = '';
    lines.forEach((line, i) => {
      const outer = document.createElement('span');
      outer.className = 'line';
      outer.setAttribute('aria-hidden', 'true');
      const inner = document.createElement('span');
      inner.style.setProperty('--delay', `${i * 90}ms`);
      inner.textContent = line.join(' ');
      outer.append(inner);
      el.append(outer);
    });
    el.classList.add('split');
  });
}

// ── 6. Sayfa geçişi perdesi ──────────────────────────────────
/**
 * Astro'nun View Transitions'ı DOM'u değiştirirken araya siyah bir
 * perde çekiyoruz. Amaç dikişi gizlemek değil, geçişi bir jest hâline
 * getirmek: sayfa kararır, yeni sayfa yazısıyla birlikte açılır.
 */
function curtain() {
  let el = document.querySelector<HTMLElement>('.curtain');
  if (!el) {
    el = document.createElement('div');
    el.className = 'curtain';
    el.setAttribute('aria-hidden', 'true');
    document.body.append(el);
  }
  const node = el;

  document.addEventListener('astro:before-preparation', () => {
    if (REDUCED.matches) return;
    node.classList.remove('off');
    node.classList.add('on');
  });

  document.addEventListener('astro:after-swap', () => {
    window.scrollTo(0, 0);
  });

  document.addEventListener('astro:page-load', () => {
    if (REDUCED.matches) { node.classList.remove('on', 'off'); return; }
    requestAnimationFrame(() => {
      node.classList.remove('on');
      node.classList.add('off');
      setTimeout(() => node.classList.remove('off'), 700);
    });
  });
}

// ── Bağlama ──────────────────────────────────────────────────
let teardown: (() => void)[] = [];

function mount() {
  for (const fn of teardown) fn();
  teardown = [];

  split();
  reveals();
  teardown.push(scrollSkew(), cursorField(), driftBands());
}

let curtainBound = false;

document.addEventListener('astro:page-load', () => {
  if (!curtainBound) { curtain(); curtainBound = true; }
  mount();
});

document.addEventListener('astro:before-swap', () => {
  for (const fn of teardown) fn();
  teardown = [];
  io?.disconnect();
});

REDUCED.addEventListener('change', mount);
