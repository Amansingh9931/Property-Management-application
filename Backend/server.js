require('dotenv').config()
const express = require('express')
const cors = require('cors')
const jwt = require('jsonwebtoken')
const prisma = require('./lib/prisma')
const authRoutes = require('./routes/authRoutes')
const passwordRoutes = require('./routes/passwordRoutes')
const maintenanceRoutes = require('./routes/maintenanceRoutes')
const maintenanceController = require('./controllers/maintenanceController')
const { apiLimiter } = require('./Middleware/rateLimit')
const app = express()
const port = process.env.PORT || 4000

const secret = process.env.JWT_SECRET
if (!secret) {
  throw new Error('JWT_SECRET is missing from your .env file')
}


app.use(cors())
app.use(express.json({ limit: '5mb' }))
app.use('/api', apiLimiter)

const valid = (body, fields) => fields.every((field) => body[field] !== undefined && body[field] !== '')
const audit = (action, entity) => console.info(`[audit] ${new Date().toISOString()} ${action} ${entity}`)
app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'homewise-api' }))
app.use('/api/auth', authRoutes)
app.use('/api/auth/password', passwordRoutes)
app.use('/api/maintenance', maintenanceRoutes)
function authorize(...roles) {
  return (req, res, next) => {
    try {
      const token = req.headers.authorization?.replace('Bearer ', '')
      req.user = jwt.verify(token, secret)
      if (roles.length && !roles.includes(req.user.role)) {
        return res.status(403).json({
          error: { code: 'FORBIDDEN', message: 'Insufficient permission' },
        })
      }
      next()
    } catch {
      res.status(401).json({
        error: { code: 'UNAUTHORIZED', message: 'Valid access token required' },
      })
    }
  }
}
const prismaResources = {
  properties: prisma.property,
  units: prisma.unit,
  leases: prisma.lease,
  invoices: prisma.invoice,
  payments: prisma.payment,
  maintenance: prisma.maintenanceRequest,
  expenses: prisma.expense,
  documents: prisma.document,
  notifications: prisma.notification,
}
function resource(name, required = [], createOverrides = () => ({})) {
  const model = prismaResources[name]
  app.get(`/api/${name}`, authorize('owner', 'admin', 'tenant'), async (_req, res, next) => {
    try {
      const data = await model.findMany({
        ...(name === 'properties' ? { include: { units: true } } : {}),
        orderBy: { createdAt: 'desc' },
      })
      res.json({ data })
    } catch (error) {
      next(error)
    }
  })
  app.post(
    `/api/${name}`,
    authorize('owner', 'admin'),
    async (req, res, next) => {
      try {
        if (!valid(req.body, required)) {
          return res.status(400).json({
            error: {
              code: 'VALIDATION_ERROR',
              message: `Required: ${required.join(', ')}`,
            },
          })
        }
        const createData = { ...req.body, ...createOverrides(req) }
        let entry
        if (name === 'properties') {
          const unitCount = Math.max(1, Number(createData.units) || 1)
          delete createData.units
          entry = await prisma.$transaction(async (tx) => {
            const property = await tx.property.create({ data: createData })
            await tx.unit.createMany({
              data: Array.from({ length: unitCount }, (_, index) => ({
                propertyId: property.id,
                number: `Unit ${index + 1}`,
                rent: 0,
                deposit: 0,
                status: 'Available',
              })),
            })
            return property
          })
        } else {
          entry = await model.create({ data: createData })
        }
        audit('create', `${name}/${entry.id}`)
        res.status(201).json({ data: entry })
      } catch (error) {
        next(error)
      }
    },
  )
}
resource('properties', ['name', 'address', 'type'], (req) => ({ ownerId: req.user.id }))
resource('units', ['propertyId', 'number', 'rent', 'status'])
resource('leases', ['unitId', 'tenantId', 'start', 'end', 'rent', 'deposit', 'status'])
resource('invoices', ['leaseId', 'amount', 'dueDate', 'paymentStatus'])
resource('payments', ['invoiceId', 'amount', 'method'])
resource('expenses', ['propertyId', 'category', 'amount', 'date'])
resource('documents', ['ownerRef', 'type', 'url', 'version'])
resource('notifications', ['userId', 'channel', 'content', 'status'])

app.get('/api/dashboard', authorize('owner', 'admin'), async (_req, res, next) => {
  try {
    const [properties, units, maintenance, payments, invoices] = await Promise.all([
      prisma.property.count(),
      prisma.unit.findMany({ select: { status: true } }),
      prisma.maintenanceRequest.findMany({ select: { status: true } }),
      prisma.payment.findMany({ select: { amount: true } }),
      prisma.invoice.findMany({ select: { amount: true, paymentStatus: true } }),
    ])
    res.json({
      data: {
        properties,
        occupancyRate: units.length
          ? (units.filter((unit) => unit.status === 'Occupied').length / units.length) * 100
          : 0,
        rentCollected: payments.reduce(
          (total, payment) => total + Number(payment.amount),
          0,
        ),
        outstandingDues: invoices
          .filter((invoice) => invoice.paymentStatus !== 'paid')
          .reduce((total, invoice) => total + Number(invoice.amount), 0),
        openMaintenance: maintenance.filter((item) => item.status !== 'resolved').length,
      },
    })
  } catch (error) {
    next(error)
  }
})

app.get('/api/admin/overview', authorize('admin'), async (_req, res, next) => {
      try {
        const [users, properties, leases, invoices, payments, documents, maintenance] =
          await Promise.all([
            prisma.user.findMany({
              select: {
                id: true,
                name: true,
                email: true,
                role: true,
                createdAt: true,
              },
              orderBy: { createdAt: 'desc' },
            }),
            prisma.property.findMany({
              include: {
                owner: { select: { id: true, name: true, email: true } },
                units: {
                  include: {
                    leases: {
                      where: { status: 'active' },
                      include: {
                        tenant: {
                          select: { id: true, name: true, email: true },
                        },
                      },
                    },
                  },
                  orderBy: { number: 'asc' },
                },
              },
              orderBy: { createdAt: 'desc' },
            }),
            prisma.lease.findMany({
              include: {
                tenant: { select: { id: true, name: true, email: true } },
                unit: {
                  include: {
                    property: {
                      include: {
                        owner: { select: { id: true, name: true, email: true } },
                      },
                    },
                  },
                },
              },
              orderBy: { createdAt: 'desc' },
            }),
            prisma.invoice.findMany({
              include: {
                lease: {
                  include: {
                    tenant: { select: { id: true, name: true, email: true } },
                    unit: {
                      include: {
                        property: {
                          include: {
                            owner: { select: { id: true, name: true, email: true } },
                          },
                        },
                      },
                    },
                  },
                },
                payments: true,
              },
              orderBy: { dueDate: 'desc' },
            }),
            prisma.payment.findMany({
              include: {
                invoice: {
                  include: {
                    lease: {
                      include: {
                        tenant: { select: { id: true, name: true, email: true } },
                        unit: {
                          include: {
                            property: {
                              include: {
                                owner: {
                                  select: { id: true, name: true, email: true },
                                },
                              },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
              orderBy: { createdAt: 'desc' },
            }),
            prisma.document.findMany({ orderBy: { createdAt: 'desc' } }),
            prisma.maintenanceRequest.findMany({
              include: maintenanceController.include,
              orderBy: { createdAt: 'desc' },
            }),
          ])

        res.json({
          data: {
            users,
            properties,
            leases,
            invoices,
            payments,
            documents,
            maintenance,
            generatedAt: new Date().toISOString(),
          },
    })
  } catch (error) {
    next(error)
  }
})
app.use((_req, res) => res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Route not found' } }))
app.use((err, _req, res, _next) => {
  const status = err.status || 500
  if (status >= 500) {
    console.error(err)
  }
  const code = err.code || 'INTERNAL_ERROR'
  const message = status === 500 ? 'Something went wrong' : err.message
  res.status(status).json({ error: { code, message } })
})
app.listen(port, () => console.log(`Homewise API listening on http://localhost:${port}`))
