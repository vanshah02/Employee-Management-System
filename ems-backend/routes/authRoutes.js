import express from 'express'
import {
    login,
    registerEmployee,
    registerAdmin,
    forgotPassword,
    resetPassword
} from '../controllers/authController.js'
import { protect, adminOnly } from '../middleware/authMiddleware.js'

const router = express.Router()

router.post('/login', login)
router.post('/register-employee', protect, adminOnly, registerEmployee)
router.post('/register-admin', protect, adminOnly, registerAdmin)
router.post('/forgot-password', forgotPassword)
router.post('/reset-password/:token', resetPassword)

export default router