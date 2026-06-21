// Mock source data: each system's view of the same transactions.
// In production, swap these for your gateway API, ledger export, and
// bank settlement file — each normalized to { id, amt }.

export const gateway = [
  { id: "TXN-8841920", amt: 1250.0 },
  { id: "TXN-8841845", amt: 9400.0 },
  { id: "TXN-8841802", amt: 420.5 },
  { id: "TXN-8841790", amt: 3180.25 },
  { id: "TXN-8841755", amt: 7500.0 },
  { id: "TXN-8841710", amt: 88.0 },
  { id: "TXN-8841688", amt: 15000.0 },
  { id: "TXN-8841640", amt: 620.0 },
  { id: "TXN-8841599", amt: 2340.0 },
  { id: "TXN-8841560", amt: 455.75 },
  { id: "TXN-8841522", amt: 1899.0 },
  { id: "TXN-8841498", amt: 75.2 },
  { id: "TXN-8841455", amt: 12400.0 },
  { id: "TXN-8841401", amt: 330.0 },
  { id: "TXN-8841377", amt: 6750.5 },
  { id: "TXN-8841340", amt: 19.99 },
  { id: "TXN-8841299", amt: 845.0 },
  { id: "TXN-8841255", amt: 2100.0 },
  { id: "TXN-8841210", amt: 560.4 },
  { id: "TXN-8841188", amt: 9999.0 },
];

// Transactions still pending the bank settlement file (flagged "in review").
export const reviewing = new Set(["TXN-8841640", "TXN-8841599"]);

// Transactions that posted to the ledger but never cleared the bank.
const notCleared = new Set(["TXN-8841920", "TXN-8841845", "TXN-8841755"]);

// Bank-side amount adjustments (fees, FX rounding) keyed by txn id.
const bankAdjust = {
  "TXN-8841790": 3180.0, // FX rounding
  "TXN-8841688": 14997.5, // wire fee unposted
};

// Ledger: most posted; two dropped at posting.
export const ledger = gateway
  .filter((t) => !["TXN-8841802", "TXN-8841710"].includes(t.id))
  .map((t) => ({ id: t.id, amt: t.amt }));

// Bank: excludes not-cleared and in-review; applies adjustments.
export const bank = ledger
  .filter((t) => !notCleared.has(t.id) && !reviewing.has(t.id))
  .map((t) => ({ id: t.id, amt: bankAdjust[t.id] ?? t.amt }));
