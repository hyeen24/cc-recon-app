import { fmt } from "../lib/reconcile.js";

function Stat({ k, v, d, cls }) {
  return (
    <div className="stat">
      <div className="k">{k}</div>
      <div className={"v " + (cls || "")}>{v}</div>
      <div className="d">{d}</div>
    </div>
  );
}

export default function SummaryBand({ stats }) {
  return (
    <div className="band">
      <Stat k="Volume reconciled" v={stats.total.toLocaleString()} d="across 3 systems" />
      <Stat k="Matched" v={stats.matched.toLocaleString()} d={`${stats.clean}% clean`} cls="ok" />
      <Stat k="Breaks" v={stats.breaks} d={`$${fmt(stats.exposure)} exposure`} cls="bad" />
      <Stat k="In review" v={stats.warn} d="awaiting bank file" cls="warn" />
    </div>
  );
}
