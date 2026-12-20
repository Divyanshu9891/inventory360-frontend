import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { data } from '../../features/slices';
import { useApi, Field, Select } from '../../components/ui';
import { RESOURCES } from '../../config/resources';
const blankPart = { itemCode: '', description: '', qtyPerSet: '1' };
export default function ResourceForm({ resource, id, role, back }) {
  const cfg = RESOURCES[resource];
  const dispatch = useDispatch();
  const item = useApi(cfg.path).find(i => i._id === id);
  const choices = f => (typeof f.options === 'function' ? f.options(role) : f.options);
  const blank = Object.fromEntries(cfg.fields.map(f => [f.key, f.parts ? [blankPart] : f.options ? choices(f)[0] : '']));
  const [form, setForm] = useState(() => (item ? { ...blank, ...item } : blank));
  const set = (k, v) => setForm(old => ({ ...old, [k]: v }));
  const valid = cfg.fields.every(f => f.optional || (f.parts ? form.parts.length > 0 && form.parts.every(p => p.itemCode && p.description) : String(form[f.key] ?? '').trim()));
  const save = () => {
    dispatch(data.actions.send({ url: item ? `${cfg.path}/${item._id}` : cfg.path, method: item ? 'PATCH' : 'POST', body: form, refresh: [cfg.path] }));
    back();
  };
  return (<>
    <button className="link" onClick={back}>‹ Cancel</button>
    <h2 className="font-bold">{item ? 'Edit' : 'Create'} {cfg.single}</h2>
    <div className="card grid gap-3 md:grid-cols-2">
      {cfg.fields.map(f => f.parts ? <div key={f.key} className="space-y-2 md:col-span-2"><p className="text-sm font-medium">Parts</p>
        {form.parts.map((p, i) => <div key={i} className="grid gap-2 sm:grid-cols-[1fr_2fr_6rem_auto]">
          {Object.keys(blankPart).map(x => <input key={x} aria-label={x} placeholder={x} className="input" value={p[x] ?? ''} onChange={e => set('parts', form.parts.map((o, j) => (j === i ? { ...o, [x]: e.target.value } : o)))} />)}
          <button className="link" onClick={() => set('parts', form.parts.filter((_, j) => j !== i))}>Remove</button></div>)}
        <button className="link" onClick={() => set('parts', [...form.parts, blankPart])}>Add part</button></div>
        : item && f.fixed ? <p key={f.key}><b>{f.label}: </b>{String(form[f.key])}</p>
          : <Field key={f.key} name={f.label}>{f.options ? <Select options={choices(f)} value={form[f.key]} onChange={e => set(f.key, e.target.value)} />
            : <input className="input" value={form[f.key] ?? ''} onChange={e => set(f.key, e.target.value)} />}</Field>)}
    </div>
    <button className="btn" disabled={!valid} onClick={save}>{item ? 'Save changes' : `Create ${cfg.single}`}</button>
  </>);
}
