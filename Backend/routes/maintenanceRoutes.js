const express = require('express')
const authController = require('../controllers/authController')
const maintenanceController = require('../controllers/maintenanceController')

const router = express.Router()

router.get('/', authController.authenticate, maintenanceController.list)
router.post('/', authController.authenticate, maintenanceController.create)
router.patch('/:id', authController.authenticate, maintenanceController.update)

module.exports = router
