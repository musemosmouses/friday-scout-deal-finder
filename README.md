# Friday Scout — Black Friday &amp; Cyber Monday Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/musemosmouses/friday-scout-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/musemosmouses/friday-scout-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Friday Scout is a static, no-framework deal finder for Black Friday and
Cyber Monday 2026. It lists **40 real deals** — each with the product, the
store, a link to it at that store, the sale price, the usual price, the
discount, the time the price was checked, the source that showed it, and an
honest verdict (NEW LOW / STRONG DEAL / GOOD DEAL / ROUTINE SALE).

## What it does

- **Deal board** (`#/`): search, category chips, store and minimum-discount
  filters, and sorting by best verdict, biggest discount, lowest price or A–Z.
- **Deal detail** (`#/deal/<id>`): verdict with evidence, source, check time,
  and a cross-store price comparison when the same product is on sale at
  more than one store.
- **Best deals** (`#/best`): the top 10 deals ranked by verdict, then discount.
- **Compare** (`#/compare`): any two deals side by side.
- **How we check** (`#/sources`): methodology, sources and what each verdict
  means.

## How the prices were checked

Every price was read by the builder on **27 November 2026** from a store page
or a deals source that names the store (Mashable's Black Friday ad roundup,
the TrendThread Black Friday Deals Diary, Yahoo Shopping, Popular Science,
9to5Toys, DealNews, Kohl's doorbuster listings and Best Buy's own
announcement). Prices change fast on Black Friday — the site says so on every
page, and shoppers should confirm the price at the store before buying.

## Run it

```sh
node serve.ts   # serves app/ at http://localhost:8080
```

No build step, no network at runtime, no framework. Static files under
`app/` only; `main.ts` copies `app/` and `screenshots/` to the output
directory and writes `dossier.json`.

## License

MIT — see [LICENSE](LICENSE).
