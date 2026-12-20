import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { data } from '../features/slices';
export const CATEGORIES = ['electric', 'locker', 'furniture', 'interio', 'hardware'];
export const STATUSES = ['in_stock', 'pdi', 'replacement', 'scrap', 'dispatched'];
export const label = v => ({ in_stock: 'In storage', pdi: 'PDI', dispatched: 'Gone out' }[v] || v);
export function useApi(url, empty = []) {
  const dispatch = useDispatch();
  useEffect(() => { dispatch(data.actions.load(url)); }, [url, dispatch]);
  return useSelector(s => s.data.cache[url]) ?? empty;
}
export const Field = ({ name, children }) => <label className="block text-sm font-medium">{name}<div className="mt-1">{children}</div></label>;
export const Select = ({ options, ...p }) => <select className="input" {...p}>{options.map(o => <option key={o} value={o}>{label(o)}</option>)}</select>;
export const Table = ({ head, rows }) => (
  <div className="card overflow-x-auto"><table className="w-full text-left text-sm">
    <thead><tr>{head.map(h => <th key={h} className="p-2 text-brand">{h}</th>)}</tr></thead>
    <tbody>{rows.map((r, i) => <tr key={i} className="border-t border-neutral-100">{r.map((c, j) => <td key={j} className="p-2 align-top">{c}</td>)}</tr>)}</tbody>
  </table>{!rows.length && <p className="p-3 text-neutral-500">Nothing here yet.</p>}</div>
);
