const FILTERS = [
  { key: "all", label: "All" },
  { key: "break", label: "Breaks" },
  { key: "warn", label: "In review" },
  { key: "match", label: "Matched" },
];

export default function FilterBar({ filter, onChange }) {
  return (
    <>
      <span className="ttitle">Transaction-level recon</span>
      {FILTERS.map((f) => (
        <button
          key={f.key}
          className={"filt" + (filter === f.key ? " on" : "")}
          onClick={() => onChange(f.key)}
        >
          {f.label}
        </button>
      ))}
    </>
  );
}
