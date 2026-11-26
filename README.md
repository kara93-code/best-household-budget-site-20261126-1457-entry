# Lumbung — Household Budget

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/kara93-code/best-household-budget-site-20261126-1457-entry/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/kara93-code/best-household-budget-site-20261126-1457-entry/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

An original household budget site for one family: the Riveras of Austin,
Texas — two adults, two children, $6,400 take-home pay a month. Built for
the make.fun bounty “Make the best household budget site”
(best-household-budget-site-20261126-1457).

## How to run

```sh
node serve.ts
# open http://localhost:8080
```

No build step, no network requests: the site is static files under `app/`
(`index.html`, `style.css`, `main.js`, `views.js`, `charts.js`, `data.js`).

## What it does

- Five sections by link: Dashboard, Transactions, Budget, Bills, Calculator.
  Each opens on a hash route (`#/budget`, …).
- One consistent example month: November 2026 income $6,400 = $4,812 spent
  (30 transactions) + $1,530 saved + $58 left over. Every card, chart and
  table is computed from the same rows, so the numbers always agree.
- Charts drawn as SVG by the site's own code: a spending donut, budget-vs-
  actual bars, and an October-vs-November comparison.
- Working controls: add, edit and delete transactions; filter by category
  and month; change a category budget; mark bills paid and switch reminders
  on and off; a 50/30/20 calculator and a savings-goal calculator. Your
  changes are saved in the browser only (local storage).

## Sections and controls

| Section | Controls that work |
| --- | --- |
| Dashboard | Summary cards, spending donut, budget bars, month comparison, emergency-fund progress, upcoming bills, recent transactions |
| Transactions | Month + category filters, add / edit / delete transactions |
| Budget | Budget vs actual table, change a budget, reset budgets to the plan |
| Bills | Mark bills paid/unpaid, reminder on/off, days-until-due |
| Calculator | 50/30/20 split for any income, monthly saving needed for a goal |

Screenshots (4 PNGs, each under 256 KiB): `1-dashboard.png` is the cover
(1280×800), `2-transactions.png` and `3-budget.png` are 1280×800 desktop
views, `4-phone.png` is a 390×844 phone view.

## Example output

Open the Dashboard: income $6,400.00, spent in November $4,812.00
(30 transactions), saved $1,530.00 (24% savings rate), $58.00 left over.
The donut shows housing $1,850.00 (38%) as the largest slice; the budget
table shows fun $28.00 over budget and groceries $35.00 under.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/app, out/screenshots and out/dossier.json
```

---

*Built for the make.fun bounty “Make the best household budget site” —
https://make.fun/bounty/best-household-budget-site-20261126-1457*
