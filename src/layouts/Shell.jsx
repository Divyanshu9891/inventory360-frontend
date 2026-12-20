import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { auth } from '../features/slices';
import Dashboard from '../pages/Dashboard';
import Profile from '../pages/Profile';
import Resource from '../pages/resources';
import { GoodsIn, Stock, PickList } from '../pages/Operations';
export default function Shell({ role }) {
  const dispatch = useDispatch();
  const manager = role !== 'supervisor';
  const pages = { Dashboard: <Dashboard />, 'Goods in': <GoodsIn />, 'Stock and goods out': <Stock manager={manager} />, 'Pick list': <PickList />,
    ...(manager && { [role === 'superadmin' ? 'Admins and supervisors' : 'Supervisors']: <Resource key="u" resource="users" role={role} />,
      Products: <Resource key="p" resource="products" role={role} />, Locations: <Resource key="l" resource="locations" role={role} /> }),
    Profile: <Profile /> };
  const names = Object.keys(pages);
  const [page, setPage] = useState(manager ? 'Dashboard' : 'Goods in');
  const i = names.indexOf(page);
  const Arrow = ({ to, text, hint }) => <button aria-label={hint} disabled={!to} onClick={() => setPage(to)} className="px-2 text-3xl text-brand disabled:opacity-25">{text}</button>;
  return (
    <div className="min-h-screen md:flex">
      <aside className="border-b border-brand/15 bg-white p-3 md:w-60 md:shrink-0 md:border-r">
        <img src="/logo.png" alt="Godrej Inventory 360" className="w-32 md:w-48" />
        <nav className="flex gap-1 overflow-x-auto md:flex-col">
          {names.map(p => <button key={p} onClick={() => setPage(p)} className={`rounded-lg px-3 py-2 text-left whitespace-nowrap ${p === page ? 'bg-brand text-white' : 'hover:bg-mist'}`}>{p}</button>)}
          <button className="link px-3 py-2 text-left whitespace-nowrap" onClick={() => dispatch(auth.actions.logout())}>Sign out</button>
        </nav>
      </aside>
      <main className="min-w-0 flex-1 space-y-4 p-4 md:p-6">
        <div className="flex items-center"><Arrow to={names[i - 1]} text="‹" hint="Previous screen" /><h1 className="flex-1 text-2xl font-bold">{page}</h1><Arrow to={names[i + 1]} text="›" hint="Next screen" /></div>
        {pages[page]}
      </main>
    </div>
  );
}
