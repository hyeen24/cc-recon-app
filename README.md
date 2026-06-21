# Payments Reconciliation Dashboard

A React app showing data flow and transaction-level reconciliation across
three systems: Payment Gateway → Core Ledger → Settlement Bank.

## Run

```bash
npm install
npm run dev
```

Then open the URL Vite prints (default http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Structure

```
src/
  main.jsx                 entry point
  App.jsx                  composes the page, holds filter state
  data/
    sources.js             mock data for the 3 systems (swap for real feeds)
  lib/
    reconcile.js           join + classify engine, summary, flow totals, fmt
  components/
    Header.jsx             title block
    SummaryBand.jsx        4 KPI stats
    DataFlow.jsx           3-node flow diagram with deltas
    FilterBar.jsx          All / Breaks / In review / Matched
    ReconTable.jsx         transaction-level table
  styles/
    global.css             all styling + design tokens
```

## Wiring in real data

Replace the three arrays in `src/data/sources.js` (`gateway`, `ledger`,
`bank`), each normalized to `{ id, amt }`. The engine in
`src/lib/reconcile.js` joins them by `id` and classifies every row as
matched, break, or in review — all KPIs, flow deltas, and the table derive
from that output, so nothing else needs to change.

To classify differently, edit the branch logic in `reconcile()`.
```
