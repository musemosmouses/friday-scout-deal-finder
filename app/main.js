// Friday Scout — hash router plus the board's search, filter and sort state.
// No network at runtime: every view renders from the local deals file.
import { DEALS } from "./data/deals.js";
import { money } from "./format.js";
import { bestDeals, sameProduct } from "./verdict.js";
import { boardView, dealView, bestView, compareView, sourcesView } from "./views.js";

const view = document.getElementById("view");

export const state = {
  query: "",
  category: "All",
  store: "All",
  minPct: 0,
  sort: "best",
  compareA: "airpods-amazon",
  compareB: "airpods-walmart",
};

export function applyFilters(list) {
  const q = state.query.trim().toLowerCase();
  let out = list.filter((d) => {
    if (q && !(d.title + " " + d.store + " " + d.cat).toLowerCase().includes(q)) return false;
    if (state.category !== "All" && d.cat !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (d.pct < state.minPct) return false;
    return true;
  });
  if (state.sort === "discount") out = [...out].sort((a, b) => b.pct - a.pct);
  else if (state.sort === "price") out = [...out].sort((a, b) => a.sale - b.sale);
  else if (state.sort === "az") out = [...out].sort((a, b) => a.title.localeCompare(b.title));
  else out = bestDeals(out, out.length);
  return out;
}

export function dealById(id) {
  return DEALS.find((d) => d.id === id);
}

function boardStats() {
  const avg = Math.round(DEALS.reduce((s, d) => s + d.pct, 0) / DEALS.length);
  const best = bestDeals(DEALS, 1)[0];
  return {
    count: DEALS.length,
    avgPct: avg,
    bestSale: best.sale,
    bestTitle: best.title,
    stores: new Set(DEALS.map((d) => d.store)).size,
  };
}

function render() {
  const hash = location.hash || "#/";
  const parts = hash.replace(/^#\/?/, "").split("/");
  document.querySelectorAll("[data-nav]").forEach((a) => {
    const key = a.getAttribute("data-nav");
    a.classList.toggle("active", (parts[0] || "board") === key || (parts[0] === "" && key === "board"));
  });
  if (parts[0] === "deal" && parts[1]) {
    const deal = dealById(parts[1]);
    view.innerHTML = deal ? dealView(deal, sameProduct(DEALS, deal)) : '<p class="empty">That deal is not on the board. <a href="#/">Back to all deals</a>.</p>';
    window.scrollTo(0, 0);
    return;
  }
  if (parts[0] === "best") {
    view.innerHTML = bestView(bestDeals(DEALS, 10));
    window.scrollTo(0, 0);
    return;
  }
  if (parts[0] === "compare") {
    const a = dealById(state.compareA) || DEALS[0];
    const b = dealById(state.compareB) || DEALS[1];
    view.innerHTML = compareView(a, b, DEALS);
    document.getElementById("cmpA").addEventListener("change", (e) => { state.compareA = e.target.value; render(); });
    document.getElementById("cmpB").addEventListener("change", (e) => { state.compareB = e.target.value; render(); });
    window.scrollTo(0, 0);
    return;
  }
  if (parts[0] === "sources") {
    view.innerHTML = sourcesView();
    window.scrollTo(0, 0);
    return;
  }
  const filtered = applyFilters(DEALS);
  view.innerHTML = boardView(filtered, state, boardStats());
  document.getElementById("q").addEventListener("input", (e) => { state.query = e.target.value; renderBoardOnly(); });
  document.getElementById("store").addEventListener("change", (e) => { state.store = e.target.value; render(); });
  document.getElementById("minpct").addEventListener("change", (e) => { state.minPct = Number(e.target.value); render(); });
  document.getElementById("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  view.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => { state.category = chip.getAttribute("data-cat"); render(); });
  });
}

// Typing in search re-renders only the grid, so focus stays in the box.
function renderBoardOnly() {
  const filtered = applyFilters(DEALS);
  const grid = document.getElementById("grid");
  const count = document.getElementById("count");
  if (!grid || !count) { render(); return; }
  count.textContent = filtered.length + " deal" + (filtered.length === 1 ? "" : "s") + " shown";
  if (filtered.length === 0) {
    grid.outerHTML = '<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>';
    return;
  }
  import("./views.js").then((m) => {
    grid.innerHTML = filtered.map(m.dealCard).join("");
  });
}

window.addEventListener("hashchange", render);
render();

