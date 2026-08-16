import dotenv from 'dotenv'
dotenv.config()

import connectDB from './config/db.js'
import bcrypt from 'bcryptjs'
import Admin from './models/Admin.js'
import Employee from './models/Employee.js'

await connectDB()

// Clear existing
await Admin.deleteMany()
await Employee.deleteMany()

// Create admin
await Admin.create({
    name: 'Vansh',
    email: 'admin@gmail.com',
    password: await bcrypt.hash('123', 10)
})

// Create employees
const employees = [
    {
        name: 'Aarav',
        email: 'employee1@gmail.com',
        password: '123',
        department: 'IT'
    },
    {
        name: 'Vivaan',
        email: 'employee2@gmail.com',
        password: '123',
        department: 'HR'
    },
    {
        name: 'Aditya',
        email: 'employee3@gmail.com',
        password: '123',
        department: 'Finance'
    },
    {
        name: 'Krish',
        email: 'employee4@gmail.com',
        password: '123',
        department: 'Marketing'
    },
    {
        name: 'Yash',
        email: 'employee5@gmail.com',
        password: '123',
        department: 'Sales'
    },
]

for (const emp of employees) {
    await Employee.create({
        name: emp.name,
        email: emp.email,
        password: await bcrypt.hash(emp.password, 10),
        department: emp.department
    })
}

console.log('Database seeded successfully!')
console.log('Admin: admin@gmail.com / 123')
console.log('Employees: employee1@gmail.com to employee5@gmail.com / 123')
process.exit()