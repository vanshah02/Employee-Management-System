import React, { useState } from 'react'
import { registerEmployeeAPI, registerAdminAPI } from '../../utils/api.js'

const AddUser = () => {
    const [role, setRole] = useState('employee') // employee | admin
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [department, setDepartment] = useState('')
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')

    const submitHandler = async (e) => {
        e.preventDefault()
        setLoading(true)
        setMessage('')

        const data = role === 'employee'
            ? await registerEmployeeAPI(name, email, password, department)
            : await registerAdminAPI(name, email, password)

        if (data.message) {
            setMessage(data.message)
            if (data.employee || data.admin) {
                setName(''); setEmail(''); setPassword('');setDepartment('')
            }
        }

        setLoading(false)
    }

    return (
        <div className='p-5 bg-[#1c1c1c] mt-7 rounded max-w-md'>
            <h3 className='text-white text-lg font-semibold mb-5'>Add New User</h3>

            {/* Role Toggle */}
            <div className='flex gap-3 mb-6'>
                <button
                    onClick={() => setRole('employee')}
                    className={`px-4 py-2 rounded text-sm ${role === 'employee' ? 'bg-emerald-500 text-white' : 'bg-[#2c2c2c] text-gray-400'}`}>
                    Employee
                </button>
                <button
                    onClick={() => setRole('admin')}
                    className={`px-4 py-2 rounded text-sm ${role === 'admin' ? 'bg-emerald-500 text-white' : 'bg-[#2c2c2c] text-gray-400'}`}>
                    Admin
                </button>
            </div>

            {message && (
                <p className={`text-sm mb-4 ${message.toLowerCase().includes('created') ? 'text-emerald-400' : 'text-red-400'}`}>
                    {message}
                </p>
            )}

            <form onSubmit={submitHandler} className='flex flex-col gap-4'>
                <div>
                    <label className='text-sm text-gray-300 mb-1 block'>Full Name</label>
                    <input value={name} onChange={(e) => setName(e.target.value)}
                        className='w-full bg-transparent border border-gray-500 rounded px-3 py-2 text-white outline-none focus:border-emerald-400'
                        placeholder='John Doe' required />
                </div>
                <div>
                    <label className='text-sm text-gray-300 mb-1 block'>Email</label>
                    <input value={email} onChange={(e) => setEmail(e.target.value)}
                        type='email'
                        className='w-full bg-transparent border border-gray-500 rounded px-3 py-2 text-white outline-none focus:border-emerald-400'
                        placeholder='john@example.com' required />
                </div>

                <div>
        <label className='text-sm text-gray-300 mb-1 block'>Department</label>
        <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className='w-full bg-[#1c1c1c] border border-gray-500 rounded px-3 py-2 text-white outline-none focus:border-emerald-400'
            required
        >
            <option value="">Select Department</option>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
            <option value="Marketing">Marketing</option>
            <option value="Sales">Sales</option>
            <option value="Operations">Operations</option>
        </select>
    </div>

                <div>
                    <label className='text-sm text-gray-300 mb-1 block'>Password</label>
                    <input value={password} onChange={(e) => setPassword(e.target.value)}
                        type='password'
                        className='w-full bg-transparent border border-gray-500 rounded px-3 py-2 text-white outline-none focus:border-emerald-400'
                        placeholder='••••••••' required />
                </div>
                <button disabled={loading}
                    className='bg-emerald-500 hover:bg-emerald-600 text-white py-2 rounded font-medium disabled:opacity-50'>
                    {loading ? 'Creating...' : `Add ${role === 'admin' ? 'Admin' : 'Employee'}`}
                </button>
            </form>
        </div>
    )
}

export default AddUser