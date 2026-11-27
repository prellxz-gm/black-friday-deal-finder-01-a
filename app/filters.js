// Filtering and sorting for DealSieve: pure functions over the deal list,
// so the grid, the count line and the screenshots all show the same result.

import { discountPct, savedAmount } from './verdict.js';

export function applyFilters(deals, state) {
  const q = state.query.trim().toLowerCase();
  let out = deals.filter((d) => {
    if (state.category !== 'All' && d.category !== state.category) return false;
    if (state.store !== 'All' && d.store !== state.store) return false;
    if (state.minDiscount > 0 && discountPct(d) < state.minDiscount) return false;
    if (q && !(d.title + ' ' + d.store + ' ' + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  if (state.sort === 'discount') out = [...out].sort((a, b) => discountPct(b) - discountPct(a));
  else if (state.sort === 'price') out = [...out].sort((a, b) => a.price - b.price);
  else if (state.sort === 'saved') out = [...out].sort((a, b) => savedAmount(b) - savedAmount(a));
  return out;
}

export function defaultState() {
  return { query: '', category: 'All', store: 'All', minDiscount: 0, sort: 'discount' };
}

// Filtered links (?cat=Audio&min=50&sort=discount) restore the same view.
export function stateFromUrl(search) {
  const s = defaultState();
  const p = new URLSearchParams(search);
  if (p.get('q')) s.query = p.get('q');
  if (p.get('cat')) s.category = p.get('cat');
  if (p.get('store')) s.store = p.get('store');
  if (p.get('min')) s.minDiscount = Number(p.get('min')) || 0;
  if (p.get('sort')) s.sort = p.get('sort');
  return s;
}
