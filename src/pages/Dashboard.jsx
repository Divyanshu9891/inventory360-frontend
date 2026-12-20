import { useApi, Table, label } from '../components/ui';
import { BarChart, SplitBar } from '../components/Charts';
const COLORS = { in_stock: '#2e7d32', pdi: '#f9a825', replacement: '#1565c0', scrap: '#c62828', dispatched: '#757575' };
export default function Dashboard() {
  const d = useApi('/api/dashboard', { finishedGoods: [], byStatus: [], space: [], recent: [] });
  const status = Object.keys(COLORS).map(k => ({ label: label(k), color: COLORS[k], value: d.byStatus.find(x => x._id === k)?.n || 0 }));
  return (<>
    <div className="grid gap-4 md:grid-cols-2">
      <section className="card"><h2 className="mb-2 font-bold">Stock by status</h2><SplitBar parts={status} /></section>
      <section className="card"><h2 className="mb-2 font-bold">Space used</h2>
        <BarChart max={100} rows={d.space.map(z => ({ label: label(z._id), value: Math.round((z.used / z.capacity) * 100), text: `${z.used} of ${z.capacity}`, color: z.used / z.capacity > 0.85 ? '#c62828' : undefined }))} /></section>
    </div>
    <section className="card"><h2 className="mb-2 font-bold">Complete finished sets</h2>
      <BarChart rows={d.finishedGoods.map(f => ({ label: f.name, value: f.completeSets, text: f.completeSets + (f.low ? ' (low)' : ''), color: f.low ? '#c62828' : '#2e7d32' }))} /></section>
    <h2 className="font-bold">Finished goods parts</h2>
    <Table head={['Product', 'Category', 'Parts in storage']} rows={d.finishedGoods.map(f => [f.name, f.category, f.parts.map(p => <div key={p.itemCode}>{p.itemCode}: {p.qty}</div>)])} />
    <h2 className="font-bold">Recent activity</h2>
    <Table head={['Time', 'Serial', 'Action', 'From', 'To', 'By']} rows={d.recent.map(m => [new Date(m.createdAt).toLocaleString(), m.serialNo, m.action, m.from, m.to, m.by?.name])} />
  </>);
}
