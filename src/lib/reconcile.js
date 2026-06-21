import { gateway, ledger, bank, reviewing } from "../data/sources.js";

export const STATUS_LABEL = {
  match: "Matched",
  break: "Break",
  warn: "In review",
};

export const fmt = (n) =>
  n === null || n === undefined
    ? "—"
    : n.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });

// Join the three system views by transaction id and classify each row.
export function reconcile() {
  const lMap = new Map(ledger.map((t) => [t.id, t.amt]));
  const bMap = new Map(bank.map((t) => [t.id, t.amt]));

  return gateway.map((g) => {
    const l = lMap.has(g.id) ? lMap.get(g.id) : null;
    const b = bMap.has(g.id) ? bMap.get(g.id) : null;
    let status, reason, delta;

    if (l === null) {
      status = "break";
      reason = "Dropped at posting";
      delta = -g.amt;
    } else if (reviewing.has(g.id)) {
      status = "warn";
      reason = "Awaiting bank file";
      delta = -l;
    } else if (b === null) {
      status = "break";
      reason = "Not in bank file";
      delta = -l;
    } else if (Math.abs(b - l) > 0.005) {
      status = "break";
      reason = b < l ? "Fee / FX discrepancy" : "Overpayment";
      delta = +(b - l).toFixed(2);
    } else {
      status = "match";
      reason = "—";
      delta = 0;
    }

    return { id: g.id, g: g.amt, l, b, delta, status, reason };
  });
}

export function summarize(recon) {
  const breaks = recon.filter((r) => r.status === "break");
  const warn = recon.filter((r) => r.status === "warn");
  const matched = recon.filter((r) => r.status === "match");
  const exposure = breaks.reduce((s, r) => s + Math.abs(r.delta), 0);
  return {
    total: recon.length,
    matched: matched.length,
    breaks: breaks.length,
    warn: warn.length,
    exposure,
    clean: ((matched.length / recon.length) * 100).toFixed(2),
  };
}

export function flowTotals() {
  const sum = (arr) => arr.reduce((s, t) => s + t.amt, 0);
  return {
    gw: { n: gateway.length, v: sum(gateway) },
    lg: { n: ledger.length, v: sum(ledger), d: ledger.length - gateway.length },
    bk: { n: bank.length, v: sum(bank), d: bank.length - gateway.length },
  };
}
