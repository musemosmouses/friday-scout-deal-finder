// Friday Scout — small formatting helpers, one job each.
// All money is US dollars; all check times are 27 November 2026.
export function money(amount) {
  return "$" + Number(amount).toFixed(2).replace(/\.00$/, "");
}

export function moneyFull(amount) {
  return "$" + Number(amount).toFixed(2);
}

export function pctOff(sale, usual) {
  if (!usual || usual <= sale) return 0;
  return Math.round(((usual - sale) / usual) * 100);
}

export function savedAmount(sale, usual) {
  return Math.max(0, Number((usual - sale).toFixed(2)));
}

// The check stamp every deal carries: one line, WIB first, UTC in brackets.
export const CHECKED_LABEL = "27 Nov 2026, 14:40 WIB (07:40 UTC)";

export function shortChecked() {
  return "Checked 27 Nov 2026, 14:40 WIB";
}
// One short line per deal for the board header and detail pages.
export function dealSummary(deal) {
  return deal.title + " at " + deal.store + ": " + money(deal.sale) +
    " (was " + moneyFull(deal.usual) + ", " + deal.pct + "% off) — " + deal.verdict;
}

