import { fmt } from "../lib/reconcile.js";

function Node({ name, role, rows }) {
  return (
    <div className="node">
      <div className="nname">{name}</div>
      <div className="nrole">{role}</div>
      {rows.map(([label, val, isDelta]) => (
        <div className="nrow" key={label}>
          <span>{label}</span>
          <b style={isDelta && val < 0 ? { color: "var(--break)" } : undefined}>
            {isDelta && val > 0 ? "+" + val : val}
          </b>
        </div>
      ))}
    </div>
  );
}

function Arrow({ label, lat }) {
  return (
    <div className="arrow">
      <div className="pipe">{label}</div>
      <svg viewBox="0 0 60 18">
        <line x1="2" y1="9" x2="50" y2="9" stroke="#4a7fd4" strokeWidth="1.5" />
        <polygon points="50,4 58,9 50,14" fill="#4a7fd4" />
      </svg>
      <div className="lat">{lat}</div>
    </div>
  );
}

export default function DataFlow({ flow }) {
  return (
    <>
      <p className="section-label">Data flow</p>
      <div className="flow">
        <Node
          name="Payment Gateway"
          role="Source · authorizations"
          rows={[
            ["Records", flow.gw.n.toLocaleString()],
            ["Value", "$" + fmt(flow.gw.v)],
            ["Feed", "API stream"],
          ]}
        />
        <Arrow label="capture" lat="~2s · 0 drop" />
        <Node
          name="Core Ledger"
          role="Middle · book of record"
          rows={[
            ["Posted", flow.lg.n.toLocaleString()],
            ["Value", "$" + fmt(flow.lg.v)],
            ["Delta", flow.lg.d, true],
          ]}
        />
        <Arrow label="settle file" lat="batch · 06:00" />
        <Node
          name="Settlement Bank"
          role="Target · cleared funds"
          rows={[
            ["Cleared", flow.bk.n.toLocaleString()],
            ["Value", "$" + fmt(flow.bk.v)],
            ["Delta", flow.bk.d, true],
          ]}
        />
      </div>
    </>
  );
}
