import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import crypto from 'crypto'
import Admin from '../models/Admin.js'
import Employee from '../models/Employee.js'
import sendEmail from '../utils/sendEmail.js'
import { passwordResetEmail } from '../utils/emailTemplates.js'

const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN
    })
}

// POST /api/auth/login
export const login = async (req, res) => {
    const { email, password } = req.body
    try {
        // Check admin
        const admin = await Admin.findOne({ email })
        if (admin) {
            const isMatch = await bcrypt.compare(password, admin.password)
            if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' })
            return res.json({
                role: 'admin',
                token: generateToken(admin._id, 'admin'),
                data: { name: admin.name, email: admin.email }
            })
        }

        // Check employee
        const employee = await Employee.findOne({ email })
        if (!employee) return res.status(401).json({ message: 'Invalid credentials' })

        const isMatch = await bcrypt.compare(password, employee.password)
        if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' })

        return res.json({
            role: 'employee',
            token: generateToken(employee._id, 'employee'),
            data: employee
        })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

// POST /api/auth/register-employee  — admin only
export const registerEmployee = async (req, res) => {
    const { name, email, password, department } = req.body
    try {
        const exists = await Employee.findOne({ email })
        if (exists) return res.status(400).json({ message: 'Employee already exists' })

        const hashedPassword = await bcrypt.hash(password, 10)
        const employee = await Employee.create({ name, email, password: hashedPassword, department })

        res.status(201).json({ message: 'Employee created', employee })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

// POST /api/auth/register-admin  — admin only
export const registerAdmin = async (req, res) => {
    const { name, email, password } = req.body
    try {
        const exists = await Admin.findOne({ email })
        if (exists) return res.status(400).json({ message: 'Admin already exists' })

        const hashedPassword = await bcrypt.hash(password, 10)
        const admin = await Admin.create({ name, email, password: hashedPassword })

        res.status(201).json({ message: 'Admin created', admin })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

// POST /api/auth/forgot-password
export const forgotPassword = async (req, res) => {
    const { email } = req.body
    try {
        // Check both admin and employee
        let user = await Admin.findOne({ email })
        let role = 'admin'

        if (!user) {
            user = await Employee.findOne({ email })
            role = 'employee'
        }

        if (!user) return res.status(404).json({ message: 'No account found with that email' })

        // Generate raw token and hash it for storage
        const rawToken = crypto.randomBytes(32).toString('hex')
        const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex')

        user.passwordResetToken = hashedToken
        user.passwordResetExpires = Date.now() + 15 * 60 * 1000  // 15 minutes
        await user.save()

        const resetURL = `${process.env.FRONTEND_URL}/reset-password/${rawToken}?role=${role}`

        await sendEmail({
            to: user.email,
            subject: 'EMS Password Reset',
            html: passwordResetEmail(user.name, resetURL)
        })

        res.json({ message: 'Password reset email sent' })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

// POST /api/auth/reset-password/:token
export const resetPassword = async (req, res) => {
    const { token } = req.params
    const { password, role } = req.body

    try {
        const hashedToken = crypto.createHash('sha256').update(token).digest('hex')

        const Model = role === 'admin' ? Admin : Employee
        const user = await Model.findOne({
            passwordResetToken: hashedToken,
            passwordResetExpires: { $gt: Date.now() }
        })

        if (!user) return res.status(400).json({ message: 'Token is invalid or has expired' })

        user.password = await bcrypt.hash(password, 10)
        user.passwordResetToken = undefined
        user.passwordResetExpires = undefined
        await user.save()

        res.json({ message: 'Password reset successful. You can now log in.' })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}