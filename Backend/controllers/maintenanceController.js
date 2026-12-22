const prisma = require('../lib/prisma')

const maintenanceInclude = {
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
}

const validationError = (message) => {
  const error = new Error(message)
  error.status = 400
  error.code = 'VALIDATION_ERROR'
  return error
}

const forbiddenError = (message = 'Insufficient permission') => {
  const error = new Error(message)
  error.status = 403
  error.code = 'FORBIDDEN'
  return error
}

const audit = (action, entity) =>
  console.info(`[audit] ${new Date().toISOString()} ${action} ${entity}`)

exports.include = maintenanceInclude

exports.list = async (req, res, next) => {
  try {
    if (!['owner', 'admin', 'tenant'].includes(req.user.role)) {
      throw forbiddenError()
    }
    let where = {}
    if (req.user.role === 'tenant') {
      where = { tenantId: req.user.id }
    } else if (req.user.role === 'owner') {
      where = { unit: { property: { ownerId: req.user.id } } }
    }
    const data = await prisma.maintenanceRequest.findMany({
      where,
      include: maintenanceInclude,
      orderBy: { createdAt: 'desc' },
    })
    res.json({ data })
  } catch (error) {
    next(error)
  }
}

exports.create = async (req, res, next) => {
  try {
    if (req.user.role !== 'tenant') {
      throw forbiddenError('Only tenants can raise maintenance requests')
    }
    const { unitId, category, priority, description, image } = req.body || {}
    if (!unitId || !category || !priority || !description) {
      throw validationError(
        'Unit, category, priority and description are required',
      )
    }
    if (image && !/^data:image\/(png|jpe?g|webp);base64,/i.test(image)) {
      throw validationError('Image must be a PNG, JPEG or WebP data URL')
    }
    const lease = await prisma.lease.findFirst({
      where: {
        tenantId: req.user.id,
        unitId,
        status: 'active',
      },
    })
    if (!lease) {
      throw forbiddenError(
        'You can only raise requests for your active unit',
      )
    }
    const entry = await prisma.maintenanceRequest.create({
      data: {
        unitId,
        tenantId: req.user.id,
        category,
        priority,
        description,
        photos: image ? [image] : [],
        status: 'open',
      },
      include: maintenanceInclude,
    })
    audit('create', `maintenance/${entry.id}`)
    res.status(201).json({ data: entry })
  } catch (error) {
    next(error)
  }
}

exports.update = async (req, res, next) => {
  try {
    if (!['owner', 'admin'].includes(req.user.role)) {
      throw forbiddenError()
    }
    const { status } = req.body || {}
    const allowedStatuses =
      req.user.role === 'admin'
        ? ['assigned', 'in_progress', 'resolved']
        : ['in_progress', 'resolved', 'escalated']
    if (!allowedStatuses.includes(status)) {
      throw validationError('Invalid maintenance status')
    }
    const request = await prisma.maintenanceRequest.findUnique({
      where: { id: req.params.id },
      include: {
        unit: { include: { property: { select: { ownerId: true } } } },
      },
    })
    if (!request) {
      const error = new Error('Maintenance request not found')
      error.status = 404
      error.code = 'NOT_FOUND'
      throw error
    }
    if (
      req.user.role === 'owner' &&
      request.unit.property.ownerId !== req.user.id
    ) {
      throw forbiddenError()
    }
    const entry = await prisma.maintenanceRequest.update({
      where: { id: request.id },
      data: { status },
      include: maintenanceInclude,
    })
    audit('update', `maintenance/${entry.id}`)
    res.json({ data: entry })
  } catch (error) {
    next(error)
  }
}
