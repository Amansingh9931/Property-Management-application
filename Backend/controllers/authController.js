const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const prisma = require('../lib/prisma')

const JWT_SECRET = process.env.JWT_SECRET
const ALLOWED_SIGNUP_ROLES = ['owner', 'tenant']
const ALLOWED_LOGIN_ROLES = ['owner', 'admin', 'tenant']

const publicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
})

const issueTokens = (user) => ({
  accessToken: jwt.sign(publicUser(user), JWT_SECRET, { expiresIn: '15m' }),
  refreshToken: jwt.sign({ sub: user.id }, JWT_SECRET, { expiresIn: '7d' }),
})

const isNonEmptyString = (value) =>
  typeof value === 'string' && value.trim().length > 0

const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

const validationError = (message) => {
  const error = new Error(message)
  error.status = 400
  error.code = 'VALIDATION_ERROR'
  return error
}

const authenticateError = () => {
  const error = new Error('Invalid email or password')
  error.status = 401
  error.code = 'UNAUTHORIZED'
  return error
}

const syncConfiguredAdmin = async (email, password) => {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  const adminPassword = process.env.ADMIN_PASSWORD
  if (
    !adminEmail ||
    !adminPassword ||
    email !== adminEmail ||
    password !== adminPassword
  ) {
    return null
  }
  const passwordHash = await bcrypt.hash(password, 12)
  return prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      name: 'PROMA Administrator',
      passwordHash,
      role: 'admin',
    },
    create: {
      name: 'PROMA Administrator',
      email: adminEmail,
      passwordHash,
      role: 'admin',
    },
  })
}

exports.authenticate = (req, _res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '')
    req.user = jwt.verify(token, JWT_SECRET)
    next()
  } catch {
    const error = authenticateError()
    error.message = 'Valid access token required'
    next(error)
  }
}

exports.getProfile = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id || req.user.sub },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    })
    if (!user) {
      throw authenticateError()
    }
    res.json({ data: publicUser(user) })
  } catch (error) {
    next(error)
  }
}

exports.updateProfile = async (req, res, next) => {
  try {
    const { name, email, password } = req.body || {}
    if (!isNonEmptyString(name) || !isNonEmptyString(email)) {
      throw validationError('Name and email are required')
    }
    if (!isValidEmail(email.trim())) {
      throw validationError('A valid email is required')
    }
    if (password !== undefined && password !== '' && password.length < 6) {
      throw validationError('Password must be at least 6 characters')
    }

    const data = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
    }
    if (password) {
      data.passwordHash = await bcrypt.hash(password, 12)
    }

    const user = await prisma.user.update({
      where: { id: req.user.id || req.user.sub },
      data,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    })
    res.json({
      data: {
        user: publicUser(user),
        ...issueTokens(user),
      },
    })
  } catch (error) {
    if (error?.code === 'P2002') {
      error.status = 409
      error.code = 'EMAIL_EXISTS'
      error.message = 'An account with this email already exists'
    }
    next(error)
  }
}

exports.deleteProfile = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user.sub
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { role: true },
    })
    if (!user) {
      throw authenticateError()
    }

    const [propertyCount, leaseCount, maintenanceCount, auditCount] =
      await Promise.all([
        prisma.property.count({ where: { ownerId: userId } }),
        prisma.lease.count({ where: { tenantId: userId } }),
        prisma.maintenanceRequest.count({
          where: {
            OR: [{ tenantId: userId }, { vendorId: userId }],
          },
        }),
        prisma.auditLog.count({ where: { actorId: userId } }),
      ])
    if (
      propertyCount > 0 ||
      leaseCount > 0 ||
      maintenanceCount > 0 ||
      auditCount > 0
    ) {
      const error = new Error(
        'Delete related properties, leases, maintenance records, or audit records before deleting this account',
      )
      error.status = 409
      error.code = 'ACCOUNT_HAS_DEPENDENCIES'
      throw error
    }

    await prisma.user.delete({ where: { id: userId } })
    res.json({ data: { deleted: true } })
  } catch (error) {
    if (error?.code === 'P2003') {
      error.status = 409
      error.code = 'ACCOUNT_HAS_DEPENDENCIES'
      error.message =
        'Delete related properties, leases, maintenance records, or audit records before deleting this account'
    }
    next(error)
  }
}

exports.signup = async (req, res, next) => {
  try {
    const { name, email, password, role = 'owner' } = req.body || {}

    if (!isNonEmptyString(name) || !isNonEmptyString(email) || !isNonEmptyString(password)) {
      throw validationError('Name, email and password are required')
    }
    if (!isValidEmail(email.trim())) {
      throw validationError('A valid email is required')
    }
    if (password.length < 6) {
      throw validationError('Password must be at least 6 characters')
    }
    if (!ALLOWED_SIGNUP_ROLES.includes(role)) {
      throw validationError('Invalid account type')
    }

    const normalizedEmail = email.trim().toLowerCase()
    const passwordHash = await bcrypt.hash(password, 12)
    const user = await prisma.user.create({
      data: {
        name: name.trim(),
        email: normalizedEmail,
        passwordHash,
        role,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    })

    res.status(201).json({
      data: {
        user: publicUser(user),
        ...issueTokens(user),
      },
    })
  } catch (error) {
    if (error?.code === 'P2002') {
      error.status = 409
      error.code = 'EMAIL_EXISTS'
      error.message = 'An account with this email already exists'
    }
    next(error)
  }
}

exports.login = async (req, res, next) => {
  try {
    const { email, password, role } = req.body || {}

    if (!isNonEmptyString(email) || !isNonEmptyString(password)) {
      throw validationError('Email and password are required')
    }
    if (!isValidEmail(email.trim())) {
      throw validationError('A valid email is required')
    }
    if (role && !ALLOWED_LOGIN_ROLES.includes(role)) {
      throw validationError('Invalid account type')
    }

    const normalizedEmail = email.trim().toLowerCase()
    const configuredAdmin = await syncConfiguredAdmin(normalizedEmail, password)
    const user =
      configuredAdmin ||
      (await prisma.user.findUnique({
        where: { email: normalizedEmail },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          passwordHash: true,
        },
      }))

    if (!user?.passwordHash || !(await bcrypt.compare(password, user.passwordHash))) {
      throw authenticateError()
    }
    if (role && role !== user.role) {
      throw authenticateError()
    }

    res.json({
      data: {
        user: publicUser(user),
        ...issueTokens(user),
      },
    })
  } catch (error) {
    next(error)
  }
}
