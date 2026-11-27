// Rendering for DealSieve: turns deals into cards, the compare table and the
// detail view. All text comes from data.js; nothing is fetched at runtime.

import { discountPct, money, savedAmount, verdictClass } from './verdict.js';

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function cardHtml(d) {
  const pct = discountPct(d);
  return `<article class="card">
    <div class="card-top"><span class="store">${esc(d.store)}</span><span class="cat">${esc(d.category)}</span><span class="pct">−${pct}%</span></div>
    <h3><a href="#/deal/${d.id}">${esc(d.title)}</a></h3>
    <p class="prices"><span class="now">${money(d.price)}</span> <s class="was">${money(d.was)}</s> <span class="save">save ${money(savedAmount(d))}</span></p>
    <p class="verdict ${verdictClass(d.verdict)}">${esc(d.verdict)}</p>
    <p class="evidence">${esc(d.evidence)}</p>
    <p class="meta">Checked ${esc(d.checked)} · ${esc(d.source)}</p>
    <a class="buy" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a>
  </article>`;
}

export function gridHtml(deals) {
  if (!deals.length) return '<p class="empty">No deals match — clear a filter to see the full list.</p>';
  return deals.map(cardHtml).join('');
}

export function compareHtml(comparisons) {
  return comparisons.map((c) => {
    const best = Math.min(...c.rows.map((r) => r[1]));
    const rows = c.rows.map(([store, price]) =>
      `<tr${price === best ? ' class="best"' : ''}><td>${esc(store)}</td><td>${money(price)}</td><td>${price === best ? 'Cheapest' : ''}</td></tr>`).join('');
    return `<section class="compare"><h3>${esc(c.product)}</h3><table><thead><tr><th>Store</th><th>Price</th><th></th></tr></thead><tbody>${rows}</tbody></table><p>${esc(c.note)}</p></section>`;
  }).join('');
}

export function detailHtml(d) {
  const pct = discountPct(d);
  return `<article class="detail">
    <p class="crumb"><a href="#/">← All deals</a></p>
    <div class="card-top"><span class="store">${esc(d.store)}</span><span class="cat">${esc(d.category)}</span><span class="pct">−${pct}%</span></div>
    <h2>${esc(d.title)}</h2>
    <p class="prices big"><span class="now">${money(d.price)}</span> <s class="was">${money(d.was)}</s> <span class="save">save ${money(savedAmount(d))} (${pct}% off)</span></p>
    <p class="verdict ${verdictClass(d.verdict)}">${esc(d.verdict)}</p>
    <p class="evidence">${esc(d.evidence)}</p>
    <dl class="facts">
      <dt>Store</dt><dd>${esc(d.store)}</dd>
      <dt>Checked</dt><dd>${esc(d.checked)}</dd>
      <dt>Price read at</dt><dd>${esc(d.source)}</dd>
    </dl>
    <a class="buy big" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a>
    <p class="note">Prices move on Black Friday — confirm the price on the store page before you buy.</p>
  </article>`;
}
