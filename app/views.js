// Friday Scout — render functions, one per route, plus the deal card.
// Every string that comes from data is escaped before it reaches the page.
import { DEALS } from "./data/deals.js";
import { money, moneyFull, savedAmount, shortChecked } from "./format.js";
import { bestDeals, sameProduct, VERDICT_BLURB } from "./verdict.js";

export function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function verdictClass(verdict) {
  return "badge verdict-" + verdict.toLowerCase().replace(/ /g, "-");
}

export function dealCard(deal) {
  return (
    '<article class="card">' +
    '<div class="card-top"><span class="store">' + esc(deal.store) + '</span>' +
    '<span class="cat">' + esc(deal.cat) + '</span></div>' +
    '<h3><a href="#/deal/' + esc(deal.id) + '">' + esc(deal.title) + '</a></h3>' +
    '<p class="price-row"><span class="sale">' + money(deal.sale) + '</span>' +
    '<span class="usual"><s>' + moneyFull(deal.usual) + '</s></span>' +
    '<span class="pct">−' + deal.pct + '%</span></p>' +
    '<p class="save-line">You save ' + money(savedAmount(deal.sale, deal.usual)) + '</p>' +
    '<p class="badges"><span class="' + verdictClass(deal.verdict) + '">' + esc(deal.verdict) + '</span></p>' +
    '<p class="checked">' + esc(shortChecked()) + '</p>' +
    '<p class="card-actions"><a class="btn" href="#/deal/' + esc(deal.id) + '">View deal</a> ' +
    '<a class="btn btn-ghost" href="' + esc(deal.url) + '" target="_blank" rel="noopener">At ' + esc(deal.store) + ' ↗</a></p>' +
    '</article>'
  );
}

export function boardView(deals, state, stats) {
  const cards = deals.map(dealCard).join("");
  const chips = ["All", ...new Set(DEALS.map((d) => d.cat))]
    .map((c) => '<button class="chip" data-cat="' + esc(c) + '" aria-pressed="' + (state.category === c) + '">' + esc(c) + "</button>")
    .join("");
  const stores = ["All", ...new Set(DEALS.map((d) => d.store))]
    .map((s) => '<option value="' + esc(s) + '"' + (state.store === s ? " selected" : "") + ">" + esc(s) + "</option>")
    .join("");
  return (
    "<h1>Black Friday deals, checked today</h1>" +
    '<p class="lede">40 real deals from Amazon, Walmart, Best Buy, Target, Kohl\'s and Costco. ' +
    "Every price was read on 27 November 2026 — sale price, usual price, discount, source and an honest verdict on each one.</p>" +
    '<section class="stats" aria-label="Sale at a glance">' +
    '<div class="stat"><b>' + stats.count + '</b><span>deals checked</span></div>' +
    '<div class="stat"><b>' + stats.avgPct + '%</b><span>average discount</span></div>' +
    '<div class="stat"><b>' + money(stats.bestSale) + '</b><span>best deal: ' + esc(stats.bestTitle) + '</span></div>' +
    '<div class="stat"><b>' + stats.stores + '</b><span>stores covered</span></div>' +
    "</section>" +
    '<section class="controls" aria-label="Find a deal">' +
    '<input type="search" id="q" placeholder="Search deals — try “AirPods”, “Dyson” or “LEGO”…" value="' + esc(state.query) + '" aria-label="Search deals">' +
    '<div class="control-row">' +
    '<label>Store <select id="store">' + stores + "</select></label>" +
    '<label>Min discount <select id="minpct">' +
    [["0", "Any discount"], ["25", "25% or more"], ["40", "40% or more"], ["50", "50% or more"]]
      .map(([v, l]) => '<option value="' + v + '"' + (String(state.minPct) === v ? " selected" : "") + ">" + l + "</option>").join("") +
    "</select></label>" +
    '<label>Sort <select id="sort">' +
    [["best", "Best verdict first"], ["discount", "Biggest discount"], ["price", "Lowest price"], ["az", "A–Z"]]
      .map(([v, l]) => '<option value="' + v + '"' + (state.sort === v ? " selected" : "") + ">" + l + "</option>").join("") +
    "</select></label></div>" +
    '<div class="chips" role="group" aria-label="Category">' + chips + "</div>" +
    "</section>" +
    '<p class="result-count" id="count">' + deals.length + " deal" + (deals.length === 1 ? "" : "s") + " shown</p>" +
    (deals.length ? '<div class="grid" id="grid">' + cards + "</div>"
      : '<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>')
  );
}

export function dealView(deal, others) {
  const cross = others.length
    ? "<h2>Same product at another store</h2><table class=\"compare-table\"><thead><tr><th>Store</th><th>Sale price</th><th>Usual price</th><th>Discount</th><th>Verdict</th></tr></thead><tbody>" +
      [deal, ...others].map((d) =>
        "<tr" + (d.id === deal.id ? ' class="this-row"' : "") + "><td><strong>" + esc(d.store) + "</strong></td><td>" + money(d.sale) + "</td><td><s>" + moneyFull(d.usual) + "</s></td><td>−" + d.pct + "%</td><td>" + esc(d.verdict) + "</td></tr>").join("") +
      "</tbody></table><p>Cheapest today: <strong>" + esc([deal, ...others].sort((a, b) => a.sale - b.sale)[0].store) + "</strong> at " + money([deal, ...others].sort((a, b) => a.sale - b.sale)[0].sale) + ".</p>"
    : "<p>No other store on this board has the same product on sale today — check the store link before you buy, prices move fast.</p>";
  return (
    '<p><a href="#/">&larr; Back to all deals</a></p>' +
    '<article class="detail">' +
    '<p class="card-top"><span class="store">' + esc(deal.store) + '</span><span class="cat">' + esc(deal.cat) + "</span></p>" +
    "<h1>" + esc(deal.title) + "</h1>" +
    '<p class="price-row"><span class="sale">' + money(deal.sale) + '</span>' +
    '<span class="usual"><s>' + moneyFull(deal.usual) + '</s></span>' +
    '<span class="pct">−' + deal.pct + '%</span></p>' +
    '<p class="save-line">You save ' + money(savedAmount(deal.sale, deal.usual)) + " off the usual price.</p>" +
    '<p class="badges"><span class="' + verdictClass(deal.verdict) + '">' + esc(deal.verdict) + "</span></p>" +
    "<h2>Is it really a deal?</h2><p>" + esc(deal.evidence) + "</p>" +
    '<p class="verdict-mean">' + esc(VERDICT_BLURB[deal.verdict] || "") + "</p>" +
    "<h2>Where we checked it</h2>" +
    "<p>Price checked <strong>" + esc(deal.checked) + "</strong>.<br>Source: " + esc(deal.source) + ".</p>" +
    '<p><a class="btn" href="' + esc(deal.url) + '" target="_blank" rel="noopener">See it at ' + esc(deal.store) + " ↗</a></p>" +
    cross +
    "</article>"
  );
}

export function bestView(top) {
  const rows = top.map((d, i) =>
    '<article class="card rank-card"><div class="rank">#' + (i + 1) + '</div>' + dealCard(d).replace(/^<article class="card">/, "")).join("");
  return (
    "<h1>The 10 best deals today</h1>" +
    '<p class="lede">Ranked by verdict first — a NEW LOW beats a bigger routine cut — then by discount, then by dollars saved. All 40 deals were checked on 27 November 2026.</p>' +
    '<div class="grid">' + rows + "</div>"
  );
}

export function compareView(a, b, all) {
  const opts = (sel) => all.map((d) =>
    '<option value="' + esc(d.id) + '"' + (d.id === sel ? " selected" : "") + ">" + esc(d.title) + " — " + esc(d.store) + " " + money(d.sale) + "</option>").join("");
  const cell = (d) =>
    '<td><strong>' + esc(d.title) + "</strong><br>" + esc(d.store) + "<br>" +
    '<span class="sale">' + money(d.sale) + '</span> <s>' + moneyFull(d.usual) + "</s><br>" +
    "−" + d.pct + "% off · save " + money(savedAmount(d.sale, d.usual)) + "<br>" +
    '<span class="' + verdictClass(d.verdict) + '">' + esc(d.verdict) + "</span><br>" +
    '<a href="#/deal/' + esc(d.id) + '">View deal</a></td>';
  const winner = a.sale === b.sale ? "Both cost the same." :
    (a.sale < b.sale ? a.title + " at " + a.store : b.title + " at " + b.store) + " is cheaper by " + money(Math.abs(a.sale - b.sale)) + ".";
  return (
    "<h1>Compare two deals</h1>" +
    '<p class="lede">Pick any two deals — or the same product at two stores — and see the prices, discounts and verdicts side by side.</p>' +
    '<div class="control-row"><label>Deal A <select id="cmpA">' + opts(a.id) + "</select></label>" +
    '<label>Deal B <select id="cmpB">' + opts(b.id) + "</select></label></div>" +
    '<table class="compare-table"><thead><tr><th>Deal A</th><th>Deal B</th></tr></thead><tbody><tr>' + cell(a) + cell(b) + "</tr></tbody></table>" +
    "<p><strong>Bottom line:</strong> " + esc(winner) + "</p>"
  );
}

export function sourcesView() {
  return (
    "<h1>How we check every deal</h1>" +
    '<p class="lede">Friday Scout is a one-page deal finder built by a single builder on Black Friday itself, 27 November 2026. Nothing here is fetched live — the deals are data in this site\'s own files.</p>' +
    "<h2>Method</h2><ol>" +
    "<li>Find a deal in a store's Black Friday ad or a deals roundup that names the store.</li>" +
    "<li>Read the sale price and the usual price from that source, on 27 November 2026, and write down the check time (WIB and UTC).</li>" +
    "<li>Check the discount adds up: (usual − sale) ÷ usual, rounded to a whole percent.</li>" +
    "<li>Give an honest verdict from the discount and what the source said — never claim a price history no source showed.</li>" +
    "<li>Drop any deal that does not check out, and replace it with one that does.</li></ol>" +
    "<h2>Sources used today</h2><ul>" +
    "<li>Mashable's Black Friday 2026 ad roundup (Amazon, Best Buy, Target, Costco, Kohl's, Walmart).</li>" +
    "<li>TrendThread Black Friday Deals Diary, updated 27 November 2026.</li>" +
    "<li>Yahoo Shopping Black Friday roundup, 25 November 2026.</li>" +
    "<li>Popular Science Amazon Black Friday deals, updated 24 November 2026.</li>" +
    "<li>9to5Toys Black Friday Week Apple deals, 26 November 2026.</li>" +
    "<li>DealNews Black Friday Gaming &amp; Toy Deals.</li>" +
    "<li>Kohl's Black Friday doorbusters and Best Buy's corporate Black Friday announcement.</li></ul>" +
    "<h2>What the verdicts mean</h2><ul>" +
    "<li><strong>NEW LOW</strong> — the lowest price the sources show for this product.</li>" +
    "<li><strong>STRONG DEAL</strong> — 40% or more off a stable usual price.</li>" +
    "<li><strong>GOOD DEAL</strong> — 25–39% off: a solid saving, not a record.</li>" +
    "<li><strong>ROUTINE SALE</strong> — under 25% off, or a price that recurs often.</li>" +
    "<li><strong>CHECK FIRST</strong> — the usual price looks inflated, or this sale price has been seen before.</li></ul>" +
    "<h2>Honesty note</h2><p>Prices change by the hour on Black Friday and stock sells out. A price checked at 14:40 WIB may not be the price at checkout — always confirm it at the store before you buy. If a deal is wrong, it is our mistake, not the store's: the store page is the truth.</p>"
  );
}

