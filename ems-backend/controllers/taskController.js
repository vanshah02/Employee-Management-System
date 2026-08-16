import Employee from '../models/Employee.js'
import Admin from '../models/Admin.js'
import sendEmail from '../utils/sendEmail.js'
import {
    taskAssignedEmail,
    taskCompletedEmail,
    taskFailedEmail
} from '../utils/emailTemplates.js'

// GET /api/tasks/employees
export const getAllEmployees = async (req, res) => {
    try {
        const employees = await Employee.find().select('-password')
        res.json(employees)
    } catch (error) {
        res.status(500).json({ message: 'Server error' })
    }
}

// POST /api/tasks/create  — admin assigns task
export const createTask = async (req, res) => {
    const { employeeName, title, description, date, category } = req.body
    try {
        const employee = await Employee.findOne({
            name: { $regex: new RegExp(`^${employeeName}$`, 'i') }
        })
        if (!employee) return res.status(404).json({ message: 'Employee not found' })

        const newTask = { title, description, date, category, newTask: true }
        employee.tasks.push(newTask)
        employee.taskNumber.newTask += 1
        await employee.save()

        // Email to employee
        await sendEmail({
            to: employee.email,
            subject: `New Task Assigned: ${title}`,
            html: taskAssignedEmail(employee.name, newTask)
        })

        res.status(201).json({ message: 'Task assigned', employee })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

// PATCH /api/tasks/:taskId/accept
export const acceptTask = async (req, res) => {
    try {
        const employee = await Employee.findById(req.user.id)
        const task = employee.tasks.id(req.params.taskId)
        if (!task) return res.status(404).json({ message: 'Task not found' })

        task.newTask = false
        task.active = true
        employee.taskNumber.newTask -= 1
        employee.taskNumber.active += 1
        await employee.save()

        res.json({ message: 'Task accepted', employee })
    } catch (error) {
        res.status(500).json({ message: 'Server error' })
    }
}

// PATCH /api/tasks/:taskId/complete
export const completeTask = async (req, res) => {
    try {
        const employee = await Employee.findById(req.user.id)
        const task = employee.tasks.id(req.params.taskId)
        if (!task) return res.status(404).json({ message: 'Task not found' })

        task.active = false
        task.completed = true
        employee.taskNumber.active -= 1
        employee.taskNumber.completed += 1
        await employee.save()

        // Email all admins
        const admins = await Admin.find()
        await Promise.all(admins.map(admin =>
            sendEmail({
                to: admin.email,
                subject: `Task Completed by ${employee.name}`,
                html: taskCompletedEmail(employee.name, task)
            })
        ))

        res.json({ message: 'Task marked completed', employee })
    } catch (error) {
        res.status(500).json({ message: 'Server error' })
    }
}

// PATCH /api/tasks/:taskId/fail
export const failTask = async (req, res) => {
    try {
        const employee = await Employee.findById(req.user.id)
        const task = employee.tasks.id(req.params.taskId)
        if (!task) return res.status(404).json({ message: 'Task not found' })

        task.active = false
        task.failed = true
        employee.taskNumber.active -= 1
        employee.taskNumber.failed += 1
        await employee.save()

        // Email all admins
        const admins = await Admin.find()
        await Promise.all(admins.map(admin =>
            sendEmail({
                to: admin.email,
                subject: `Task Failed by ${employee.name}`,
                html: taskFailedEmail(employee.name, task)
            })
        ))

        res.json({ message: 'Task marked failed', employee })
    } catch (error) {
        res.status(500).json({ message: 'Server error' })
    }
}

// PUT /api/tasks/:employeeId/:taskId  — admin edits a task
export const editTask = async (req, res) => {
    const { title, description, date, category } = req.body
    try {
        const employee = await Employee.findById(req.params.employeeId)
        if (!employee) return res.status(404).json({ message: 'Employee not found' })

        const task = employee.tasks.id(req.params.taskId)
        if (!task) return res.status(404).json({ message: 'Task not found' })

        if (title) task.title = title
        if (description) task.description = description
        if (date) task.date = date
        if (category) task.category = category
        await employee.save()

        res.json({ message: 'Task updated', employee })
    } catch (error) {
        res.status(500).json({ message: 'Server error' })
    }
}

// DELETE /api/tasks/:employeeId/:taskId  — admin deletes a task
export const deleteTask = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.employeeId)
        if (!employee) return res.status(404).json({ message: 'Employee not found' })

        const task = employee.tasks.id(req.params.taskId)
        if (!task) return res.status(404).json({ message: 'Task not found' })

        // Adjust counters before removing
        if (task.newTask) employee.taskNumber.newTask -= 1
        if (task.active) employee.taskNumber.active -= 1
        if (task.completed) employee.taskNumber.completed -= 1
        if (task.failed) employee.taskNumber.failed -= 1

        task.deleteOne()
        await employee.save()

        res.json({ message: 'Task deleted', employee })
    } catch (error) {
        res.status(500).json({ message: 'Server error' })
    }
}