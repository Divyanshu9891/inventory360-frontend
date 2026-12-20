// rows: [{ label, value, text?, color? }]
export function BarChart({ rows, max }) {
  const top = max || Math.max(1, ...rows.map(r => r.value));
  return <div className="space-y-2">{rows.map(r => (
    <div key={r.label}>
      <p className="text-sm">{r.label}: {r.text ?? r.value}</p>
      <div className="h-3.5 overflow-hidden rounded-full bg-neutral-200">
        <div className="h-full bg-brand transition-all" style={{ width: `${Math.min(100, (r.value / top) * 100)}%`, ...(r.color && { background: r.color }) }} />
      </div>
    </div>))}</div>;
}
export function SplitBar({ parts }) {
  const total = parts.reduce((a, p) => a + p.value, 0);
  return (<>
    <div className="flex h-4 overflow-hidden rounded-full bg-neutral-200">
      {total > 0 && parts.filter(p => p.value).map(p => <div key={p.label} style={{ flex: p.value, background: p.color }} />)}
    </div>
    <div className="mt-2 flex flex-wrap gap-x-4 text-sm">{parts.map(p => <span key={p.label}><span style={{ color: p.color }}>● </span>{p.label} {p.value}</span>)}</div>
  </>);
}
