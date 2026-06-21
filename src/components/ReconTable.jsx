import { fmt, STATUS_LABEL } from "../lib/reconcile.js";

export default function ReconTable({ rows }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Txn ID</th>
          <th className="num">Gateway</th>
          <th className="num">Ledger</th>
          <th className="num">Bank</th>
          <th className="num">Delta</th>
          <th>Status</th>
          <th className="hidem">Reason</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.id}>
            <td className="id">{r.id}</td>
            <td className="num">{fmt(r.g)}</td>
            <td className="num">{fmt(r.l)}</td>
            <td className="num">{fmt(r.b)}</td>
            <td className="num">
              {r.delta === 0 ? (
                <span className="ts">0.00</span>
              ) : (
                <span className="delta">{fmt(r.delta)}</span>
              )}
            </td>
            <td>
              <span className={"tag " + r.status}>{STATUS_LABEL[r.status]}</span>
            </td>
            <td className="hidem ts">{r.reason}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
