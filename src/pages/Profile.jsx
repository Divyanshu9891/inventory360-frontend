import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { auth, data } from '../features/slices';
import { useApi, Field, label } from '../components/ui';
export default function Profile() {
  const dispatch = useDispatch();
  const me = useApi('/api/me', {});
  const [form, setForm] = useState({ name: '', phone: '' });
  useEffect(() => { setForm({ name: me.name || '', phone: me.phone || '' }); }, [me._id, me.name, me.phone]);
  return (
    <div className="card max-w-md space-y-3">
      <p><b>Email: </b>{me.email}</p><p><b>Role: </b>{label(me.role || '')}</p>
      <Field name="Name"><input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></Field>
      <Field name="Phone"><input className="input" maxLength={20} value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></Field>
      <div className="flex gap-3">
        <button className="btn" disabled={!form.name.trim()} onClick={() => dispatch(data.actions.send({ url: '/api/me', method: 'PATCH', body: form, refresh: ['/api/me'] }))}>Save profile</button>
        <button className="btn" onClick={() => dispatch(auth.actions.logout())}>Sign out</button>
      </div>
    </div>
  );
}
