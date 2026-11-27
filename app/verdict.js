// Friday Scout — verdict labels and the ranking that powers Best deals.
// Verdict order beats discount: a NEW LOW at 40% outranks a 60% routine cut.
export const VERDICT_RANK = {
  "NEW LOW": 0,
  "STRONG DEAL": 1,
  "GOOD DEAL": 2,
  "ROUTINE SALE": 3,
  "CHECK FIRST": 4,
};

export const VERDICT_BLURB = {
  "NEW LOW": "Lowest price the sources show for this product.",
  "STRONG DEAL": "40% or more off a stable usual price.",
  "GOOD DEAL": "25–39% off — a solid saving, not a record.",
  "ROUTINE SALE": "Under 25% off, or a price that recurs often.",
  "CHECK FIRST": "The usual price looks inflated, or this sale price has been seen before.",
};

export function verdictRank(deal) {
  return VERDICT_RANK[deal.verdict] ?? 9;
}

// Best first: verdict rank, then biggest discount, then biggest saving in $.
export function compareBest(a, b) {
  const byVerdict = verdictRank(a) - verdictRank(b);
  if (byVerdict !== 0) return byVerdict;
  if (b.pct !== a.pct) return b.pct - a.pct;
  return b.usual - b.sale - (a.usual - a.sale);
}

export function bestDeals(deals, count) {
  return [...deals].sort(compareBest).slice(0, count);
}

// Same product at another store? Group by title for the compare table.
export function sameProduct(deals, deal) {
  return deals.filter((d) => d.title === deal.title && d.id !== deal.id);
}
// The six categories and the stores the board filters by.
export const CATEGORIES = ["Tech & Audio", "Smart Home", "Kitchen", "Home & Cleaning", "Toys & Games", "Fashion & Beauty"];

export function storeList(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

