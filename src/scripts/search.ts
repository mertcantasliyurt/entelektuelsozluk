/**
 * Genel arama katmanı.
 *
 * Dizin ayrı bir dosyadan (/arama-dizini.json) gelir ve tarayıcı boştayken
 * önden çekilir; her sayfaya gömülmesi sayfa başına ~60 KB'a mal oluyordu.
 * Sıralama: başlıkta tam eşleşme > baştan eşleşme > kelime başı > içinde geçme.
 */

import { trLower } from '../lib/text.mjs';

interface Row { t: string; q: string; u: string; k: string; m: string }

let rows: Row[] = [];
let loading: Promise<void> | null = null;
let bound = false;
let active = 0;
let results: Row[] = [];

function score(row: Row, q: string): number {
  const title = trLower(row.t);
  if (title === q) return 1000;
  if (title.startsWith(q)) return 500 - title.length * 0.1;
  // Kelime başında eşleşme, ortada eşleşmeden değerli.
  if (new RegExp(`(^|\\s)${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(title)) return 300;
  if (title.includes(q)) return 200;
  if (row.q.includes(q)) return 60;
  return 0;
}

function highlight(text: string, q: string): string {
  const i = trLower(text).indexOf(q);
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
  if (i < 0) return esc(text);
  return `${esc(text.slice(0, i))}<mark>${esc(text.slice(i, i + q.length))}</mark>${esc(text.slice(i + q.length))}`;
}

function render(q: string) {
  const box = document.getElementById('srchResults');
  if (!box) return;

  if (!q) {
    results = [];
    box.innerHTML = '';
    return;
  }

  if (!rows.length) {
    box.innerHTML = '<p class="r-empty">Dizin yükleniyor…</p>';
    return;
  }

  results = rows
    .map((r) => ({ r, s: score(r, q) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, 12)
    .map((x) => x.r);

  if (!results.length) {
    box.innerHTML = `<p class="r-empty">“${q}” için sonuç yok.</p>`;
    return;
  }

  active = 0;
  box.innerHTML = results
    .map((r, i) =>
      `<a href="${r.u}" role="option" class="${i === 0 ? 'on' : ''}" aria-selected="${i === 0}">` +
      `<span class="r-kind">${r.k}</span>` +
      `<span class="r-title">${highlight(r.t, q)}</span>` +
      `<span class="r-meta">${r.m}</span></a>`
    )
    .join('');
}

function move(delta: number) {
  const items = [...document.querySelectorAll<HTMLAnchorElement>('#srchResults a')];
  if (!items.length) return;
  items[active]?.classList.remove('on');
  items[active]?.setAttribute('aria-selected', 'false');
  active = (active + delta + items.length) % items.length;
  const el = items[active];
  el.classList.add('on');
  el.setAttribute('aria-selected', 'true');
  el.scrollIntoView({ block: 'nearest' });
}

/** Dizini bir kez indirir; ikinci çağrı aynı sözü bekler. */
function loadIndex(): Promise<void> {
  if (rows.length) return Promise.resolve();
  loading ??= fetch('/arama-dizini.json')
    .then((r) => (r.ok ? r.json() : []))
    .then((data: Row[]) => { rows = data; })
    .catch(() => { rows = []; });
  return loading;
}

function open() {
  const box = document.getElementById('srch');
  const input = document.getElementById('srchInput') as HTMLInputElement | null;
  if (!box || !input) return;
  box.hidden = false;
  document.body.style.overflow = 'hidden';
  input.value = '';
  render('');
  requestAnimationFrame(() => input.focus());

  // Dizin henüz gelmediyse kullanıcı yazarken hazır olur.
  loadIndex().then(() => { if (input.value) render(trLower(input.value).trim()); });
}

function close() {
  const box = document.getElementById('srch');
  if (!box || box.hidden) return;
  box.hidden = true;
  document.body.style.overflow = '';
}

function bindOnce() {
  if (bound) return;
  bound = true;

  document.addEventListener('uzay:search-open', open);

  document.addEventListener('click', (e) => {
    if ((e.target as HTMLElement)?.hasAttribute?.('data-close')) close();
  });

  document.addEventListener('keydown', (e) => {
    const box = document.getElementById('srch');
    if (!box || box.hidden) return;

    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); move(1); return; }
    if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); return; }
    if (e.key === 'Enter') {
      const el = document.querySelectorAll<HTMLAnchorElement>('#srchResults a')[active];
      if (el) { e.preventDefault(); close(); location.href = el.href; }
    }
  });

  let t: number;
  document.getElementById('srchInput')?.addEventListener('input', (e) => {
    const v = trLower((e.target as HTMLInputElement).value).trim();
    clearTimeout(t);
    t = window.setTimeout(() => loadIndex().then(() => render(v)), 70);
  });

  // Gezinme sonrası katman kapansın.
  document.addEventListener('astro:after-swap', close);
}

function boot() {
  bindOnce();
  // Tarayıcı boştayken dizini önden çek: arama açıldığında beklemesin.
  const idle = (window as any).requestIdleCallback ?? ((f: () => void) => setTimeout(f, 1800));
  idle(() => loadIndex());
}

document.addEventListener('astro:page-load', boot);
