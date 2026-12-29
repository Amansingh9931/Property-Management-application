const { ipKeyGenerator, rateLimit } = require('express-rate-limit')

const positiveInteger = (value, fallback) => {
  const parsed = Number(value)
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback
}

const minute = 60 * 1000
const hour = 60 * minute

const handler = (req, res, next, options) => {
  const retryAfterSeconds = Math.ceil(options.windowMs / 1000)
  res.setHeader('Retry-After', retryAfterSeconds)
  res.status(429).json({
    error: {
      code: 'RATE_LIMIT_EXCEEDED',
      message: 'Too many requests. Please try again later.',
      retryAfterSeconds,
    },
  })
}

const commonOptions = {
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  handler,
}

const apiLimiter = rateLimit({
  ...commonOptions,
  windowMs: positiveInteger(
    process.env.RATE_LIMIT_WINDOW_MS,
    15 * minute,
  ),
  limit: positiveInteger(process.env.RATE_LIMIT_MAX, 300),
  message: 'Too many requests.',
})

const authKeyGenerator = (req) => {
  const ip = ipKeyGenerator(req.ip)
  const email =
    typeof req.body?.email === 'string'
      ? req.body.email.trim().toLowerCase()
      : ''
  return email ? `${ip}:${email}` : ip
}

const authLimiter = rateLimit({
  ...commonOptions,
  windowMs: positiveInteger(
    process.env.AUTH_RATE_LIMIT_WINDOW_MS,
    15 * minute,
  ),
  limit: positiveInteger(process.env.AUTH_RATE_LIMIT_MAX, 10),
  keyGenerator: authKeyGenerator,
  skipSuccessfulRequests: true,
})

const signupLimiter = rateLimit({
  ...commonOptions,
  windowMs: positiveInteger(
    process.env.SIGNUP_RATE_LIMIT_WINDOW_MS,
    hour,
  ),
  limit: positiveInteger(process.env.SIGNUP_RATE_LIMIT_MAX, 5),
  keyGenerator: authKeyGenerator,
  skipSuccessfulRequests: true,
})

const forgotLimiter = rateLimit({
  ...commonOptions,
  windowMs: positiveInteger(
    process.env.FORGOT_RATE_LIMIT_WINDOW_MS,
    hour,
  ),
  limit: positiveInteger(process.env.FORGOT_RATE_LIMIT_MAX, 5),
  keyGenerator: authKeyGenerator,
})

module.exports = {
  apiLimiter,
  authLimiter,
  signupLimiter,
  forgotLimiter,
}
