require('dotenv').config()
const express = require('express')
const cors = require('cors')
const jwt = require('jsonwebtoken')
const app = express()
const port = process.env.PORT || 4000
const secret = process.env.JWT_SECRET || 'development-only-change-me'
app.use(cors())
app.use(express.json())
const db = { properties: [{ id: 'prop_1', name: 'Maple Residency', address: 'Indiranagar, Bengaluru', type: 'Apartment', units: 8 }], units: [{ id: 'unit_1', propertyId: 'prop_1', number: 'A-101', rent: 28000, deposit: 56000, status: 'occupied' }, { id: 'unit_2', propertyId: 'prop_1', number: 'A-102', rent: 32000, deposit: 64000, status: 'occupied' }], leases: [{ id: 'lease_1', unitId: 'unit_1', tenant: 'Priya Sharma', start: '2026-01-01', end: '2026-12-31', rent: 28000, status: 'active' }], invoices: [{ id: 'inv_1', leaseId: 'lease_1', amount: 28000, dueDate: '2026-12-05', status: 'paid', method: 'UPI' }], maintenance: [{ id: 'maint_1', unitId: 'unit_2', category: 'Plumbing', priority: 'high', status: 'assigned', description: 'Water leakage in kitchen' }] }
const id = (prefix) => `${prefix}_${Date.now().toString(36)}`
const valid = (body, fields) => fields.every((field) => body[field] !== undefined && body[field] !== '')
const audit = (action, entity) => console.info(`[audit] ${new Date().toISOString()} ${action} ${entity}`)
app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'homewise-api' }))
app.post('/api/auth/login', (req, res) => { const { email, role = 'owner' } = req.body; if (!email) return res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: 'Email is required' } }); const user = { id: 'usr_demo', name: 'Aman Kumar', email, role }; res.json({ data: { user, accessToken: jwt.sign(user, secret, { expiresIn: '15m' }), refreshToken: jwt.sign({ sub: user.id }, secret, { expiresIn: '7d' }) } }) })
function authorize(...roles) { return (req, res, next) => { try { const token = req.headers.authorization?.replace('Bearer ', ''); req.user = jwt.verify(token, secret); if (roles.length && !roles.includes(req.user.role)) return res.status(403).json({ error: { code: 'FORBIDDEN', message: 'Insufficient permission' } }); next() } catch { res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Valid access token required' } }) } } }
function resource(name, required = []) { app.get(`/api/${name}`, authorize('owner', 'manager', 'admin', 'tenant', 'vendor'), (_req, res) => res.json({ data: db[name] })); app.post(`/api/${name}`, authorize('owner', 'manager', 'admin'), (req, res) => { if (!valid(req.body, required)) return res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: `Required: ${required.join(', ')}` } }); const entry = { id: id(name.slice(0, 3)), ...req.body }; db[name].push(entry); audit('create', `${name}/${entry.id}`); res.status(201).json({ data: entry }) }) }
resource('properties', ['name', 'address', 'type'])
resource('units', ['propertyId', 'number', 'rent', 'status'])
resource('leases', ['unitId', 'tenant', 'start', 'end', 'rent'])
resource('invoices', ['leaseId', 'amount', 'dueDate', 'status'])
resource('maintenance', ['unitId', 'category', 'priority', 'description'])
app.get('/api/dashboard', authorize('owner', 'manager', 'admin'), (_req, res) => res.json({ data: { properties: db.properties.length, occupancyRate: 87.5, rentCollected: 246000, outstandingDues: 25000, openMaintenance: db.maintenance.filter((item) => item.status !== 'closed').length } }))
app.use((_req, res) => res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Route not found' } }))
app.use((err, _req, res, _next) => { console.error(err); res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Something went wrong' } }) })
app.listen(port, () => console.log(`Homewise API listening on http://localhost:${port}`))
