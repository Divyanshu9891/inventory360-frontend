import { useApi } from '../../components/ui';
import { RESOURCES } from '../../config/resources';
export default function ResourceList({ resource, open }) {
  const cfg = RESOURCES[resource];
  const list = useApi(cfg.path);
  return (<>
    <button className="btn" onClick={() => open({ name: 'form' })}>+ Create {cfg.single}</button>
    <div className="grid gap-3 md:grid-cols-2">
      {list.map(item => { const [title, sub] = cfg.row(item); return (
        <button key={item._id} className="card text-left hover:border-brand" onClick={() => open({ name: 'detail', id: item._id })}>
          <b className="block">{title}</b><span className="text-sm">{sub}</span></button>); })}
    </div>
    {!list.length && <p className="text-neutral-500">Nothing here yet.</p>}
  </>);
}
