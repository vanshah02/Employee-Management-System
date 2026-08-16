import mongoose from 'mongoose'

const taskSchema = new mongoose.Schema({
    title: String,
    description: String,
    date: String,
    category: String,
    active: { type: Boolean, default: false },
    newTask: { type: Boolean, default: true },
    completed: { type: Boolean, default: false },
    failed: { type: Boolean, default: false },
})

const employeeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    department: { type: String, required: true },
    taskNumber: {
        active: { type: Number, default: 0 },
        newTask: { type: Number, default: 0 },
        completed: { type: Number, default: 0 },
        failed: { type: Number, default: 0 },
    },
    tasks: [taskSchema],
    passwordResetToken: String,
    passwordResetExpires: Date,
}, { timestamps: true })

export default mongoose.model('Employee', employeeSchema)