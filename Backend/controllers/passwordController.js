const crypto = require('crypto')
const bcrypt = require('bcryptjs')
const nodemailer = require('nodemailer')
const prisma = require('../lib/prisma')

const PASSWORD_RESET_TTL_MS = 30 * 60 * 1000

const validationError = (message) => {
  const error = new Error(message)
  error.status = 400
  error.code = 'VALIDATION_ERROR'
  return error
}

const authenticateError = () => {
  const error = new Error('Current password is incorrect')
  error.status = 401
  error.code = 'UNAUTHORIZED'
  return error
}

const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

const hashResetToken = (token) =>
  crypto.createHash('sha256').update(token).digest('hex')

const createTransport = () => {
  if (!process.env.SMTP_HOST) return null
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth:
      process.env.SMTP_USER && process.env.SMTP_PASS
        ? {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          }
        : undefined,
  })
}

const sendResetEmail = async (email, resetUrl) => {
  const transport = createTransport()
  if (!transport) {
    if (process.env.NODE_ENV === 'production') {
      console.error('[password-reset] SMTP_HOST is not configured')
    } else {
      console.info(`[password-reset] ${resetUrl}`)
    }
    return
  }
  await transport.sendMail({
    from: process.env.MAIL_FROM || 'PROMA <no-reply@proma.app>',
    to: email,
    subject: 'Reset your PROMA password',
    text: `Use this one-time link to reset your PROMA password:\n\n${resetUrl}\n\nThis link expires in 30 minutes.`,
    html: `<p>Use this one-time link to reset your PROMA password:</p><p><a href="${resetUrl}">Reset password</a></p><p>This link expires in 30 minutes.</p>`,
  })
}

const ensureNewPasswordIsUnused = async (user, password) => {
  const hashes = [
    user.passwordHash,
    ...user.passwordHistory.map((entry) => entry.passwordHash),
  ].filter(Boolean)
  for (const hash of hashes) {
    if (await bcrypt.compare(password, hash)) {
      const error = new Error(
        'Choose a password you have not used before.',
      )
      error.status = 400
      error.code = 'PASSWORD_REUSED'
      throw error
    }
  }
}

const updatePassword = async (userId, password) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      passwordHash: true,
      passwordHistory: {
        select: { passwordHash: true },
        orderBy: { createdAt: 'desc' },
      },
    },
  })
  if (!user) {
    throw authenticateError()
  }
  await ensureNewPasswordIsUnused(user, password)
  const passwordHash = await bcrypt.hash(password, 12)
  await prisma.$transaction([
    prisma.passwordHistory.create({
      data: {
        userId,
        passwordHash: user.passwordHash,
      },
    }),
    prisma.user.update({
      where: { id: userId },
      data: {
        passwordHash,
        passwordResetHash: null,
        passwordResetExpiresAt: null,
      },
    }),
  ])
}

exports.forgot = async (req, res, next) => {
  try {
    const email = req.body?.email?.trim().toLowerCase()
    if (!email || !isValidEmail(email)) {
      throw validationError('A valid email is required')
    }
    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, email: true },
    })
    if (user) {
      const token = crypto.randomBytes(32).toString('hex')
      await prisma.user.update({
        where: { id: user.id },
        data: {
          passwordResetHash: hashResetToken(token),
          passwordResetExpiresAt: new Date(Date.now() + PASSWORD_RESET_TTL_MS),
        },
      })
      const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173'
      const resetUrl = `${frontendUrl}/reset-password?token=${token}`
      try {
        await sendResetEmail(user.email, resetUrl)
      } catch (emailError) {
        console.error('[password-reset] Email delivery failed', emailError)
      }
    }
    res.json({
      data: {
        message:
          'If an account exists for this email, a reset link has been sent.',
      },
    })
  } catch (error) {
    next(error)
  }
}

exports.reset = async (req, res, next) => {
  try {
    const { token, password } = req.body || {}
    if (!token || !password) {
      throw validationError('Reset token and new password are required')
    }
    if (password.length < 6) {
      throw validationError('Password must be at least 6 characters')
    }
    const resetHash = hashResetToken(token)
    const user = await prisma.user.findFirst({
      where: {
        passwordResetHash: resetHash,
        passwordResetExpiresAt: { gt: new Date() },
      },
      select: { id: true },
    })
    if (!user) {
      const error = new Error('Reset link is invalid or expired')
      error.status = 400
      error.code = 'RESET_TOKEN_INVALID'
      throw error
    }
    await updatePassword(user.id, password)
    res.json({ data: { message: 'Password reset successfully.' } })
  } catch (error) {
    next(error)
  }
}

exports.change = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body || {}
    if (!currentPassword || !newPassword) {
      throw validationError(
        'Current password and new password are required',
      )
    }
    if (newPassword.length < 6) {
      throw validationError('Password must be at least 6 characters')
    }
    const userId = req.user.id || req.user.sub
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        passwordHash: true,
        passwordHistory: {
          select: { passwordHash: true },
          orderBy: { createdAt: 'desc' },
        },
      },
    })
    if (
      !user?.passwordHash ||
      !(await bcrypt.compare(currentPassword, user.passwordHash))
    ) {
      throw authenticateError()
    }
    await ensureNewPasswordIsUnused(user, newPassword)
    const passwordHash = await bcrypt.hash(newPassword, 12)
    await prisma.$transaction([
      prisma.passwordHistory.create({
        data: {
          userId,
          passwordHash: user.passwordHash,
        },
      }),
      prisma.user.update({
        where: { id: userId },
        data: {
          passwordHash,
          passwordResetHash: null,
          passwordResetExpiresAt: null,
        },
      }),
    ])
    res.json({ data: { message: 'Password changed successfully.' } })
  } catch (error) {
    next(error)
  }
}
