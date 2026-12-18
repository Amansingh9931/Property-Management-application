module.exports = {
  name: 'User',
  idPrefix: 'usr',
  required: ['name', 'email', 'role'],
  fields: ['id', 'name', 'email', 'phone', 'role', 'createdAt', 'updatedAt'],
  seed: [
    {
      id: 'usr_demo',
      name: 'Aman Kumar',
      email: 'demo@proma.app',
      phone: '9999999999',
      role: 'owner',
    },
    {
      id: 'usr_tenant',
      name: 'Priya Sharma',
      email: 'priya@example.com',
      phone: '9999999998',
      role: 'tenant',
    },
    {
      id: 'usr_vendor',
      name: 'Shiv Kumar',
      email: 'vendor@example.com',
      phone: '9999999997',
      role: 'vendor',
    },
    {
      id: 'usr_admin',
      name: 'Nisha Rao',
      email: 'admin@example.com',
      phone: '9999999996',
      role: 'admin',
    },
  ],
}
