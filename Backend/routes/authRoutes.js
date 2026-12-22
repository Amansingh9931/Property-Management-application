const express = require('express')
const authController = require('../controllers/authController')

const router = express.Router()

router.post('/signup', authController.signup)
router.post('/login', authController.login)
router.get('/me', authController.authenticate, authController.getProfile)
router.put('/me', authController.authenticate, authController.updateProfile)
router.delete('/me', authController.authenticate, authController.deleteProfile)

module.exports = router
