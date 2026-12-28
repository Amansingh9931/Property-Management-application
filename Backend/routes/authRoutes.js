const express = require('express')
const authController = require('../controllers/authController')
const { authLimiter, signupLimiter } = require('../Middleware/rateLimit')

const router = express.Router()

router.post('/signup', signupLimiter, authController.signup)
router.post('/login', authLimiter, authController.login)
router.get('/me', authController.authenticate, authController.getProfile)
router.put('/me', authController.authenticate, authController.updateProfile)
router.delete('/me', authController.authenticate, authController.deleteProfile)

module.exports = router
