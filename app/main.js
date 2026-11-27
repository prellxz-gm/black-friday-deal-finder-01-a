// Wiring for DealSieve: state, controls, hash routing and first render.
// The grid, the count line and the compare table all read from data.js.

import { DEALS, COMPARISONS, CATEGORIES, STORES } from './data.js';
import { applyFilters, defaultState, stateFromUrl } from './filters.js';
import { gridHtml, compareHtml, detailHtml } from './render.js';

const state = stateFromUrl(location.search);
const view = document.getElementById('view');
const countEl = document.getElementById('count');
const catsEl = document.getElementById('cats');
const qEl = document.getElementById('q');
const storeEl = document.getElementById('store');
const minEl = document.getElementById('min');
const sortEl = document.getElementById('sort');

function renderControls() {
  catsEl.innerHTML = ['All', ...CATEGORIES].map((c) =>
    `<button type="button" data-cat="${c}" class="${c === state.category ? 'on' : ''}" aria-pressed="${c === state.category}">${c}</button>`).join('');
  storeEl.innerHTML = ['All', ...STORES].map((s) =>
    `<option ${s === state.store ? 'selected' : ''}>${s}</option>`).join('');
  qEl.value = state.query;
  minEl.value = String(state.minDiscount);
  sortEl.value = state.sort;
}

function render() {
  const m = location.hash.match(/^#\/deal\/([\w-]+)$/);
  if (m) {
    const deal = DEALS.find((d) => d.id === m[1]);
    view.innerHTML = deal ? detailHtml(deal) : '<p class="empty">Deal not found — <a href="#/">back to all deals</a>.</p>';
    countEl.textContent = '';
    window.scrollTo(0, 0);
    return;
  }
  const shown = applyFilters(DEALS, state);
  view.innerHTML = `<div class="grid">${gridHtml(shown)}</div>`;
  const bits = [];
  if (state.category !== 'All') bits.push(state.category);
  if (state.store !== 'All') bits.push(state.store);
  if (state.minDiscount > 0) bits.push(`${state.minDiscount}% off or more`);
  if (state.query) bits.push(`matching “${state.query}”`);
  countEl.textContent = `Showing ${shown.length} of ${DEALS.length} deals${bits.length ? ' — ' + bits.join(' · ') : ''}. Sorted by ${sortEl.options[sortEl.selectedIndex].text.toLowerCase()}.`;
}

catsEl.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-cat]');
  if (!b) return;
  state.category = b.dataset.cat;
  renderControls();
  render();
});
qEl.addEventListener('input', () => { state.query = qEl.value; render(); });
storeEl.addEventListener('change', () => { state.store = storeEl.value; render(); });
minEl.addEventListener('change', () => { state.minDiscount = Number(minEl.value); render(); });
sortEl.addEventListener('change', () => { state.sort = sortEl.value; render(); });
window.addEventListener('hashchange', render);

document.getElementById('compare').innerHTML = compareHtml(COMPARISONS);
renderControls();
render();
