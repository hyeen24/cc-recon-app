export default function Header() {
  return (
    <header>
      <div className="eyebrow">Settlement Operations · Daily Run</div>
      <h1 className="title">Payments Reconciliation</h1>
      <p className="sub">
        Run <b>RECON-2026-06-16</b> · cycle closed <b>06:14 UTC</b> · source{" "}
        <b>Gateway</b> → <b>Core Ledger</b> → <b>Settlement Bank</b>
      </p>
    </header>
  );
}
