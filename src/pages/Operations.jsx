import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { data } from '../features/slices';
import { useApi, Field, Select, Table, label } from '../components/ui';
export function GoodsIn() {
  const dispatch = useDispatch();
  const busy = useSelector(s => s.data.busy);
  const products = useApi('/api/products');
  const parts = products.flatMap(p => p.parts.map(x => ({ ...x, productCode: p.code, product: p.name, key: `${p.code}|${x.itemCode}` })));
  const [f, setF] = useState({ itemCode: '', key: '', orderNo: '', serialNo: '', status: 'in_stock' });
  const matches = parts.filter(p => p.itemCode === f.itemCode);
  const chosen = parts.find(p => p.key === f.key && p.itemCode === f.itemCode) || matches[0];
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const submit = () => {
    dispatch(data.actions.send({ url: '/api/inbound', body: { productCode: chosen.productCode, itemCode: chosen.itemCode, orderNo: f.orderNo, serialNo: f.serialNo, status: f.status } }));
    setF({ ...f, serialNo: '' });
  };
  return (<div className="card grid gap-3 md:grid-cols-2">
    <Field name="Item code"><input className="input" list="codes" value={f.itemCode} onChange={set('itemCode')} placeholder="Type or pick" />
      <datalist id="codes">{[...new Set(parts.map(p => p.itemCode))].map(c => <option key={c} value={c} />)}</datalist></Field>
    <Field name="Item description"><select className="input" value={chosen?.key || ''} onChange={e => { const p = parts.find(x => x.key === e.target.value); setF({ ...f, key: p.key, itemCode: p.itemCode }); }}>
      <option value="" disabled>Select item</option>
      {(matches.length ? matches : parts).map(p => <option key={p.key} value={p.key}>{p.description} ({p.product})</option>)}</select></Field>
    <Field name="Order number"><input className="input" value={f.orderNo} onChange={set('orderNo')} /></Field>
    <Field name="Serial number"><input className="input" value={f.serialNo} onChange={set('serialNo')} /></Field>
    <Field name="Send to"><Select options={['in_stock', 'pdi']} value={f.status} onChange={set('status')} /></Field>
    <button className="btn self-end" disabled={busy || !chosen || !f.orderNo || !f.serialNo} onClick={submit}>Get location</button>
  </div>);
}
export function Stock({ manager }) {
  const dispatch = useDispatch();
  const [f, setF] = useState({ serialNo: '', category: '', status: '' });
  const url = '/api/units?' + new URLSearchParams(Object.entries(f).filter(([, v]) => v));
  const units = useApi(url);
  const act = (path, method, body) => dispatch(data.actions.send({ url: path, method, body, refresh: [url] }));
  const exportCsv = () => {
    const rows = [['Serial', 'Item code', 'Description', 'Order', 'Status', 'Location'], ...units.map(u => [u.serialNo, u.itemCode, u.description, u.orderNo, u.status, u.location?.code])];
    const text = rows.map(r => r.map(c => `"${String(c ?? '').replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`).join(',')).join('\n');
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([text], { type: 'text/csv' })), download: 'stock.csv' });
    a.click();
  };
  return (<>
    <div className="grid gap-2 md:grid-cols-4">
      <input className="input" placeholder="Exact serial number" value={f.serialNo} onChange={e => setF({ ...f, serialNo: e.target.value })} />
      {[['category', ['', 'electric', 'locker', 'furniture', 'interio', 'hardware']], ['status', ['', 'in_stock', 'pdi', 'replacement', 'scrap', 'dispatched']]].map(([k, o]) =>
        <select key={k} aria-label={k} className="input" value={f[k]} onChange={e => setF({ ...f, [k]: e.target.value })}>{o.map(v => <option key={v} value={v}>{v ? label(v) : `Any ${k}`}</option>)}</select>)}
      <button className="btn" onClick={exportCsv}>Download CSV</button>
    </div>
    <Table head={['Serial', 'Item', 'Order', 'Location', 'Move to', ...(manager ? ['Manage'] : [])]} rows={units.map(u => [u.serialNo, <>{u.itemCode}<div>{u.description}</div></>, u.orderNo, u.location?.code || 'None',
      u.status === 'dispatched' ? 'Gone out' : <select className="input min-w-32" value={u.status} onChange={e => window.confirm(`Move ${u.serialNo} to ${label(e.target.value)}?`) && act('/api/status', 'POST', { serialNo: u.serialNo, status: e.target.value })}>
        {['in_stock', 'pdi', 'replacement', 'scrap', 'dispatched'].filter(s => s === u.status || s !== 'dispatched' || u.status === 'in_stock').map(s => <option key={s} value={s}>{label(s)}</option>)}</select>,
      ...(manager ? [<div className="flex gap-3">
        <button className="link" onClick={() => { const v = window.prompt('New order number', u.orderNo); if (v) act(`/api/units/${u._id}`, 'PATCH', { orderNo: v }); }}>Edit</button>
        <button className="link" onClick={() => window.confirm(`Delete ${u.serialNo}?`) && act(`/api/units/${u._id}`, 'DELETE')}>Delete</button></div>] : [])])} />
  </>);
}
export function PickList() {
  const products = useApi('/api/products');
  const [code, setCode] = useState('');
  const [sets, setSets] = useState(1);
  const chosen = code || products[0]?.code;
  return (<>
    <div className="grid gap-2 md:grid-cols-2">
      <Field name="Finished product"><select className="input" value={chosen || ''} onChange={e => setCode(e.target.value)}>{products.map(p => <option key={p.code} value={p.code}>{p.name}</option>)}</select></Field>
      <Field name="Number of sets"><input type="number" min="1" className="input" value={sets} onChange={e => setSets(e.target.value)} /></Field>
    </div>
    {chosen && <Picks url={`/api/picklist/${encodeURIComponent(chosen)}?sets=${sets}`} />}
  </>);
}
const Picks = ({ url }) => <Table head={['Item code', 'Needed', 'Short', 'Pick from']} rows={useApi(url).map(p => [p.itemCode, p.need, p.short, p.pick.map(u => <div key={u.serialNo}>{u.serialNo} at {u.at}</div>)])} />;
