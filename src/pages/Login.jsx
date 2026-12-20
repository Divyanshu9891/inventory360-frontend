import { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { auth } from '../features/slices';
import { api } from '../api/client';
const ROLES = [['superadmin', 'Super Admin'], ['admin', 'Admin'], ['supervisor', 'Supervisor']];
export default function Login() {
  const dispatch = useDispatch();
  const [role, setRole] = useState('supervisor');
  const roleRef = useRef(role);
  const button = useRef(null);
  roleRef.current = role;
  useEffect(() => {
    const start = async () => {
      const { clientId } = await api('/config');
      window.google.accounts.id.initialize({ client_id: clientId, callback: r => dispatch(auth.actions.googleLogin({ credential: r.credential, role: roleRef.current })) });
      if (button.current) window.google.accounts.id.renderButton(button.current, { size: 'large', width: 280 });
    };
    if (window.google) { start(); return; }
    const script = Object.assign(document.createElement('script'), { src: 'https://accounts.google.com/gsi/client', onload: start });
    document.head.appendChild(script);
  }, [dispatch]);
  return (
    <main className="grid min-h-screen place-items-center p-4">
      <div className="card w-full max-w-sm space-y-4 border-t-4 border-t-brand text-center">
        <img src="/logo.png" alt="Godrej Inventory 360" className="mx-auto w-64" />
        <div className="grid grid-cols-3 gap-1 rounded-lg bg-mist p-1" role="group" aria-label="Sign in as">
          {ROLES.map(([v, t]) => <button key={v} aria-pressed={role === v} onClick={() => setRole(v)} className={`rounded-md py-2 text-sm ${role === v ? 'bg-brand text-white' : ''}`}>{t}</button>)}
        </div>
        <div ref={button} className="flex justify-center" />
      </div>
    </main>
  );
}
