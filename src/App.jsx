import { useSelector } from 'react-redux';
import Login from './pages/Login';
import Shell from './layouts/Shell';
export default function App() {
  const session = useSelector(s => s.auth.session);
  const notice = useSelector(s => s.data.notice);
  return (<>
    {session ? <Shell role={session.role} /> : <Login />}
    {notice && <div role="status" className={`fixed inset-x-4 bottom-4 mx-auto max-w-md rounded-lg p-3 text-center font-semibold text-white ${notice.error ? 'bg-red-700' : 'bg-ink'}`}>{notice.text}</div>}
  </>);
}
