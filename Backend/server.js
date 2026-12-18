require('dotenv').config()
const express = require('express')
const cors = require('cors')
const jwt = require('jsonwebtoken')
const { createModels } = require('./models')
const app = express()
const port = process.env.PORT || 4000
const secret = process.env.JWT_SECRET || 'development-only-change-me'
app.use(cors())
app.use(express.json())
const models = createModels()
const valid = (body, fields) => fields.every((field) => body[field] !== undefined && body[field] !== '')
const audit = (action, entity) => console.info(`[audit] ${new Date().toISOString()} ${action} ${entity}`)
app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'homewise-api' }))
app.post('/api/auth/signup', (req, res) => {
  const { name, email, password, role = 'owner' } = req.body
  if (!valid(req.body, ['name', 'email', 'password'])) return res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: 'Name, email and password are required' } })
  if (!['owner', 'tenant'].includes(role)) return res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: 'Invalid account type' } })
  const user = models.users.create({ name, email, role })
  res.status(201).json({ data: { user, accessToken: jwt.sign(user, secret, { expiresIn: '15m' }), refreshToken: jwt.sign({ sub: user.id }, secret, { expiresIn: '7d' }) } })
})
app.post('/api/auth/login', (req, res) => { const { email, role = 'owner' } = req.body; if (!email) return res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: 'Email is required' } }); const user = { id: 'usr_demo', name: 'Aman Kumar', email, role }; res.json({ data: { user, accessToken: jwt.sign(user, secret, { expiresIn: '15m' }), refreshToken: jwt.sign({ sub: user.id }, secret, { expiresIn: '7d' }) } }) })
function authorize(...roles) { return (req, res, next) => { try { const token = req.headers.authorization?.replace('Bearer ', ''); req.user = jwt.verify(token, secret); if (roles.length && !roles.includes(req.user.role)) return res.status(403).json({ error: { code: 'FORBIDDEN', message: 'Insufficient permission' } }); next() } catch { res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Valid access token required' } }) } } }
function resource(name, modelName, required = [], createOverrides = () => ({})) {
  const model = models[modelName]
  app.get(`/api/${name}`, authorize('owner', 'manager', 'admin', 'tenant', 'vendor'), (_req, res) => res.json({ data: model.findAll() }))
  app.post(`/api/${name}`, authorize('owner', 'manager', 'admin'), (req, res) => {
    if (!valid(req.body, required)) return res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: `Required: ${required.join(', ')}` } })
    const entry = model.create({ ...req.body, ...createOverrides(req) })
    audit('create', `${name}/${entry.id}`)
    res.status(201).json({ data: entry })
  })
}
resource('properties', 'properties', ['name', 'address', 'type'], (req) => ({ ownerId: req.user.id }))
resource('units', 'units', ['propertyId', 'number', 'rent', 'status'])
resource('leases', 'leases', ['unitId', 'tenantId', 'start', 'end', 'rent', 'deposit', 'status'])
resource('invoices', 'invoices', ['leaseId', 'amount', 'dueDate', 'paymentStatus'])
resource('payments', 'payments', ['invoiceId', 'amount', 'method'])
resource('maintenance', 'maintenanceRequests', ['unitId', 'tenantId', 'category', 'priority', 'status'])
resource('expenses', 'expenses', ['propertyId', 'category', 'amount', 'date'])
resource('documents', 'documents', ['ownerRef', 'type', 'url', 'version'])
resource('notifications', 'notifications', ['userId', 'channel', 'content', 'status'])
app.get('/api/dashboard', authorize('owner', 'manager', 'admin'), (_req, res) => {
  const properties = models.properties.findAll()
  const units = models.units.findAll()
  const maintenance = models.maintenanceRequests.findAll()
  res.json({ data: {
    properties: properties.length,
    occupancyRate: units.length ? (units.filter((unit) => unit.status === 'Occupied').length / units.length) * 100 : 0,
    rentCollected: models.payments.findAll().reduce((total, payment) => total + Number(payment.amount), 0),
    outstandingDues: models.invoices.findAll().filter((invoice) => invoice.paymentStatus !== 'paid').reduce((total, invoice) => total + Number(invoice.amount), 0),
    openMaintenance: maintenance.filter((item) => item.status !== 'closed').length,
  } })
})
app.use((_req, res) => res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Route not found' } }))
app.use((err, _req, res, _next) => { console.error(err); res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Something went wrong' } }) })
app.listen(port, () => console.log(`Homewise API listening on http://localhost:${port}`))
