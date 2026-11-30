const items = [
  { id: 'itm-1', name: 'Laptop refresh', status: 'open' },
  { id: 'itm-2', name: 'VPN access', status: 'closed' },
];

module.exports = {
  list: () => items.slice(),
  listByStatus: (status) => (status ? items.filter((item) => item.status === status) : items.slice()),
  find: (id) => items.find((item) => item.id === id) || null,
};
