const CATEGORIES = ['electric', 'locker', 'furniture', 'interio', 'hardware'];
// fixed: cannot change after creating
export const RESOURCES = {
  products: { path: '/api/products', title: 'Products', single: 'product', removable: true,
    row: i => [`${i.code}  ${i.name}`, `${i.category}, ${i.parts.length} parts`],
    detail: i => [['Code', i.code], ['Name', i.name], ['Category', i.category], ['Minimum sets', i.minStock]],
    fields: [{ key: 'code', label: 'Product code', fixed: true }, { key: 'name', label: 'Product name' }, { key: 'category', label: 'Category', options: CATEGORIES },
      { key: 'minStock', label: 'Minimum sets', optional: true }, { key: 'parts', parts: true }] },
  locations: { path: '/api/locations', title: 'Locations', single: 'location', removable: true,
    row: i => [i.code, `${i.zone}, ${i.used} of ${i.capacity} used`],
    detail: i => [['Code', i.code], ['Section', i.section], ['Almirah', i.almirah], ['Shelf', i.shelf], ['Zone', i.zone], ['Category', i.category], ['Used', `${i.used} of ${i.capacity}`]],
    fields: [{ key: 'code', label: 'Location code', fixed: true }, { key: 'section', label: 'Section' }, { key: 'almirah', label: 'Almirah' }, { key: 'shelf', label: 'Shelf' },
      { key: 'zone', label: 'Zone', options: ['storage', 'pdi', 'replacement', 'scrap'] }, { key: 'category', label: 'Category', options: ['any', ...CATEGORIES] }, { key: 'capacity', label: 'Capacity' }] },
  users: { path: '/api/users', title: 'Users', single: 'user', toggle: true,
    row: i => [`${i.name} (${i.role})`, `${i.email}${i.active ? '' : ' - inactive'}`],
    detail: i => [['Name', i.name], ['Email', i.email], ['Role', i.role], ['Status', i.active ? 'Active' : 'Inactive']],
    fields: [{ key: 'name', label: 'Name' }, { key: 'email', label: 'Google email', fixed: true },
      { key: 'role', label: 'Role', fixed: true, options: role => (role === 'superadmin' ? ['admin', 'supervisor'] : ['supervisor']) }] }
};
