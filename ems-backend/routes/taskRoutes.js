import express from 'express'
import {
    getAllEmployees,
    createTask,
    acceptTask,
    completeTask,
    failTask,
    editTask,
    deleteTask
} from '../controllers/taskController.js'
import { protect, adminOnly } from '../middleware/authMiddleware.js'

const router = express.Router()

router.get('/employees', protect, adminOnly, getAllEmployees)
router.post('/create', protect, adminOnly, createTask)
router.patch('/:taskId/accept', protect, acceptTask)
router.patch('/:taskId/complete', protect, completeTask)
router.patch('/:taskId/fail', protect, failTask)
router.put('/:employeeId/:taskId', protect, adminOnly, editTask)
router.delete('/:employeeId/:taskId', protect, adminOnly, deleteTask)

export default router