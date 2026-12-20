const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const prisma = require('../lib/prisma')

const JWT_SECRET = process.env.JWT_SECRET
const ALLOWED_SIGNUP_ROLES = ['owner', 'tenant']
const ALLOWED_LOGIN_ROLES = ['owner', 'manager', 'admin', 'tenant', 'vendor']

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

    const user = await prisma.user.findUnique({
      where: { email: email.trim().toLowerCase() },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        passwordHash: true,
      },
    })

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
