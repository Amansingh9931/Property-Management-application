require('dotenv').config()

const bcrypt = require('bcryptjs')
const prisma = require('../lib/prisma')

async function main() {
  const passwordHash = await bcrypt.hash('demo123', 12)
  const adminEmail = process.env.ADMIN_EMAIL
  const adminPassword = process.env.ADMIN_PASSWORD

  if (!adminEmail || !adminPassword) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD are required')
  }

  const adminPasswordHash = await bcrypt.hash(adminPassword, 12)
  await prisma.user.upsert({
    where: { email: adminEmail.trim().toLowerCase() },
    update: {
      name: 'PROMA Administrator',
      passwordHash: adminPasswordHash,
      role: 'admin',
    },
    create: {
      name: 'PROMA Administrator',
      email: adminEmail.trim().toLowerCase(),
      passwordHash: adminPasswordHash,
      role: 'admin',
    },
  })

  const owner = await prisma.user.upsert({
    where: { email: 'demo@proma.app' },
    update: {
      name: 'Aman Kumar',
      passwordHash,
      role: 'owner',
    },
    create: {
      name: 'Aman Kumar',
      email: 'demo@proma.app',
      passwordHash,
      role: 'owner',
    },
  })

  const tenant = await prisma.user.upsert({
    where: { email: 'tenant@proma.app' },
    update: { name: 'Priya Sharma', passwordHash, role: 'tenant' },
    create: {
      id: 'demo-tenant',
      name: 'Priya Sharma',
      email: 'tenant@proma.app',
      passwordHash,
      role: 'tenant',
    },
  })

  const property = await prisma.property.upsert({
    where: { id: 'demo-property' },
    update: {
      name: 'Maple Residency',
      address: 'Indiranagar, Bengaluru',
      type: 'Apartment',
      ownerId: owner.id,
    },
    create: {
      id: 'demo-property',
      ownerId: owner.id,
      name: 'Maple Residency',
      address: 'Indiranagar, Bengaluru',
      type: 'Apartment',
    },
  })

  const units = [
    ['demo-unit-101', 'A-101', '28000', '56000', 'Occupied'],
    ['demo-unit-102', 'A-102', '32000', '64000', 'Occupied'],
    ['demo-unit-103', 'A-103', '30000', '60000', 'Available'],
    ['demo-unit-201', 'B-201', '25000', '50000', 'Occupied'],
  ]
  for (const [id, number, rent, deposit, status] of units) {
    await prisma.unit.upsert({
      where: { id },
      update: { propertyId: property.id, number, rent, deposit, status },
      create: { id, propertyId: property.id, number, rent, deposit, status },
    })
  }

  await prisma.lease.upsert({
    where: { id: 'demo-lease-101' },
    update: {
      unitId: 'demo-unit-101',
      tenantId: tenant.id,
      start: new Date('2026-01-01'),
      end: new Date('2026-12-31'),
      rent: '28000',
      deposit: '56000',
      status: 'active',
    },
    create: {
      id: 'demo-lease-101',
      unitId: 'demo-unit-101',
      tenantId: tenant.id,
      start: new Date('2026-01-01'),
      end: new Date('2026-12-31'),
      rent: '28000',
      deposit: '56000',
      status: 'active',
    },
  })

  await prisma.invoice.upsert({
    where: { id: 'demo-invoice-101' },
    update: {
      leaseId: 'demo-lease-101',
      amount: '28000',
      dueDate: new Date('2026-12-05'),
      paymentStatus: 'paid',
    },
    create: {
      id: 'demo-invoice-101',
      leaseId: 'demo-lease-101',
      amount: '28000',
      dueDate: new Date('2026-12-05'),
      paymentStatus: 'paid',
    },
  })

  await prisma.payment.upsert({
    where: { id: 'demo-payment-101' },
    update: {
      invoiceId: 'demo-invoice-101',
      amount: '28000',
      method: 'UPI',
      gatewayTransactionId: 'demo-transaction-101',
    },
    create: {
      id: 'demo-payment-101',
      invoiceId: 'demo-invoice-101',
      amount: '28000',
      method: 'UPI',
      gatewayTransactionId: 'demo-transaction-101',
    },
  })

  await prisma.maintenanceRequest.upsert({
    where: { id: 'demo-maintenance-102' },
    update: {
      unitId: 'demo-unit-102',
      tenantId: tenant.id,
      category: 'Plumbing',
      priority: 'High',
      status: 'assigned',
      description: 'Water leakage in kitchen',
    },
    create: {
      id: 'demo-maintenance-102',
      unitId: 'demo-unit-102',
      tenantId: tenant.id,
      category: 'Plumbing',
      priority: 'High',
      status: 'assigned',
      description: 'Water leakage in kitchen',
    },
  })

  console.log('Demo database is ready')
}

main()
  .catch((error) => {
    console.error(error)
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
