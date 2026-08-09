/**
 * Liste içi arama, sıralama ve kademeli gösterim.
 * Tüm bölümler zaten HTML'de olduğu için filtreleme ağ isteği gerektirmez;
 * JS kapalıysa liste eksiksiz ve sıralı biçimde okunmaya devam eder.
 */

import { trLower } from '../lib/text.mjs';

function initList(root: HTMLElement) {
  if (root.dataset.listBound) return;
  root.dataset.listBound = '1';

  const grid = root.querySelector<HTMLElement>('.el-grid');
  const items = [...root.querySelectorAll<HTMLElement>('.el-item')];
  const query = root.querySelector<HTMLInputElement>('#elQuery');
  const sort = root.querySelector<HTMLSelectElement>('#elSort');
  const count = root.querySelector<HTMLElement>('#elCount');
  const empty = root.querySelector<HTMLElement>('#elEmpty');
  const more = root.querySelector<HTMLButtonElement>('#elMore');
  const rest = root.querySelector<HTMLElement>('#elRest');
  if (!grid) return;

  const pageSize = Number(root.dataset.pageSize) || 24;
  let shown = pageSize;
  let matched = items;

  const apply = () => {
    const q = trLower(query?.value ?? '').trim();

    matched = q
      ? items.filter((el) => (el.dataset.title ?? '').includes(q))
      : items;

    // Aramada tümü görünür; aramasızken kademeli gösterim sürer.
    const limit = q ? matched.length : shown;

    items.forEach((el) => { el.dataset.hidden = ''; });
    matched.slice(0, limit).forEach((el) => { delete el.dataset.hidden; });

    if (count) count.textContent = `${matched.length} bölüm`;
    if (empty) empty.hidden = matched.length > 0;

    const remaining = matched.length - limit;
    if (more) {
      more.hidden = remaining <= 0;
      if (rest) rest.textContent = `(${remaining})`;
    }

    // Yeni görünen kartlar animasyona katılsın.
    root.querySelectorAll<HTMLElement>('.el-item:not([data-hidden]) .reveal:not(.in)')
      .forEach((el) => el.classList.add('in'));
  };

  const resort = () => {
    const mode = sort?.value ?? 'new';
    const cmp: Record<string, (a: HTMLElement, b: HTMLElement) => number> = {
      new: (a, b) => (b.dataset.date ?? '').localeCompare(a.dataset.date ?? ''),
      old: (a, b) => (a.dataset.date ?? '').localeCompare(b.dataset.date ?? ''),
      long: (a, b) => Number(b.dataset.dur) - Number(a.dataset.dur),
      short: (a, b) => Number(a.dataset.dur) - Number(b.dataset.dur),
      az: (a, b) => (a.dataset.title ?? '').localeCompare(b.dataset.title ?? '', 'tr'),
    };
    const sorted = [...items].sort(cmp[mode] ?? cmp.new);
    // Tek seferde yeniden yerleştir: her append ayrı düzen hesabı doğurmasın.
    const frag = document.createDocumentFragment();
    sorted.forEach((el) => frag.append(el));
    grid.append(frag);
    apply();
  };

  let debounce: number;
  query?.addEventListener('input', () => {
    clearTimeout(debounce);
    debounce = window.setTimeout(apply, 110);
  });
  sort?.addEventListener('change', resort);
  more?.addEventListener('click', () => {
    shown += pageSize;
    apply();
  });

  apply();
}

function boot() {
  document.querySelectorAll<HTMLElement>('.el').forEach(initList);
}

document.addEventListener('astro:page-load', boot);
