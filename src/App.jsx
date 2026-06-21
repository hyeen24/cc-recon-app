import { useState, useMemo } from "react";
import Header from "./components/Header.jsx";
import SummaryBand from "./components/SummaryBand.jsx";
import DataFlow from "./components/DataFlow.jsx";
import FilterBar from "./components/FilterBar.jsx";
import ReconTable from "./components/ReconTable.jsx";
import { reconcile, summarize, flowTotals } from "./lib/reconcile.js";

export default function App() {
  const [filter, setFilter] = useState("all");

  const recon = useMemo(reconcile, []);
  const stats = useMemo(() => summarize(recon), [recon]);
  const flow = useMemo(flowTotals, []);

  const visible = useMemo(
    () => recon.filter((r) => filter === "all" || r.status === filter),
    [recon, filter]
  );

  return (
    <div className="page">
      <Header />
      <SummaryBand stats={stats} />
      <DataFlow flow={flow} />

      <div className="tablewrap">
        <div className="tbar">
          <FilterBar filter={filter} onChange={setFilter} />
        </div>
        <ReconTable rows={visible} />
      </div>

      <p className="foot">
        Recon computed live from three source datasets · {visible.length} of{" "}
        {recon.length} rows shown
      </p>
    </div>
  );
}
