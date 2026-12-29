const express = require('express')
const authController = require('../controllers/authController')
const passwordController = require('../controllers/passwordController')
const {
  authLimiter,
  forgotLimiter,
} = require('../Middleware/rateLimit')

const router = express.Router()

router.post('/forgot', forgotLimiter, passwordController.forgot)
router.post('/reset', authLimiter, passwordController.reset)
router.post(
  '/change',
  authLimiter,
  authController.authenticate,
  passwordController.change,
)

module.exports = router
