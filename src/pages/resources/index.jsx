import { useState } from 'react';
import ResourceList from './ResourceList';
import ResourceDetail from './ResourceDetail';
import ResourceForm from './ResourceForm';
// List -> Details -> Create/Edit, one for products, locations and users
export default function Resource({ resource, role }) {
  const [view, setView] = useState({ name: 'list' });
  const back = () => setView(view.name === 'form' && view.id ? { name: 'detail', id: view.id } : { name: 'list' });
  if (view.name === 'detail') return <ResourceDetail resource={resource} id={view.id} open={setView} back={() => setView({ name: 'list' })} />;
  if (view.name === 'form') return <ResourceForm resource={resource} id={view.id} role={role} back={back} />;
  return <ResourceList resource={resource} open={setView} />;
}
