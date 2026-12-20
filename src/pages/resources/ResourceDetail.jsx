import { useDispatch } from 'react-redux';
import { data } from '../../features/slices';
import { useApi } from '../../components/ui';
import { RESOURCES } from '../../config/resources';
export default function ResourceDetail({ resource, id, open, back }) {
  const cfg = RESOURCES[resource];
  const dispatch = useDispatch();
  const item = useApi(cfg.path).find(i => i._id === id);
  if (!item) return <p>Loading...</p>;
  const act = (method, body) => dispatch(data.actions.send({ url: `${cfg.path}/${id}`, method, body, refresh: [cfg.path] }));
  return (<>
    <button className="link" onClick={back}>‹ Back to list</button>
    <div className="card space-y-1">{cfg.detail(item).map(([k, v]) => <p key={k}><b>{k}: </b>{String(v)}</p>)}</div>
    {item.parts && <div className="card"><b>Parts</b>{item.parts.map(p => <p key={p.itemCode}>{p.itemCode} - {p.description} (x{p.qtyPerSet})</p>)}</div>}
    <div className="flex flex-wrap gap-3">
      <button className="btn" onClick={() => open({ name: 'form', id })}>Edit</button>
      {cfg.toggle && <button className="btn" onClick={() => act('PATCH', { active: !item.active })}>{item.active ? 'Deactivate' : 'Activate'}</button>}
      {cfg.removable && <button className="btn" onClick={() => { if (window.confirm(`Delete ${item.code}?`)) { act('DELETE'); back(); } }}>Delete</button>}
    </div>
  </>);
}
