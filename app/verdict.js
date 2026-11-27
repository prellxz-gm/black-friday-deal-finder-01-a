// Verdict math for DealSieve: every number is computed from the deal's own
// price and was-price, never typed in by hand.

export function discountPct(deal) {
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function savedAmount(deal) {
  return deal.was - deal.price;
}

// Verdict tiers, measured against the typical Black Friday markdown of 38-45%:
// a cut of 45% or more beats the typical sale, 30-44% is around it, and
// anything under 30% is modest for Black Friday. The tier is a label only;
// the evidence line on each card is what makes the call honest.
export function verdictTier(pct) {
  if (pct >= 45) return 'Deep cut';
  if (pct >= 30) return 'Solid saving';
  if (pct >= 15) return 'Modest cut';
  return 'Thin cut';
}

export function money(n) {
  return '$' + n.toFixed(2).replace(/\.00$/, '');
}

export function verdictClass(verdict) {
  return 'verdict-' + verdict.toLowerCase().replace(/ /g, '-');
}
