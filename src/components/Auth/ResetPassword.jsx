import React, { useState } from 'react'
import { resetPasswordAPI } from '../../utils/api.js'

const ResetPassword = ({ onBack }) => {
    const [password, setPassword] = useState('')
    const [confirm, setConfirm] = useState('')
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')

    // Get token and role from URL  e.g. /reset-password/TOKEN?role=employee
    const params = new URLSearchParams(window.location.search)
    const token = window.location.pathname.split('/').pop()
    const role = params.get('role') || 'employee'

    const submitHandler = async (e) => {
        e.preventDefault()
        if (password !== confirm) return alert('Passwords do not match')
        setLoading(true)
        try {
            const data = await resetPasswordAPI(token, password, role)
            setMessage(data.message)
        } catch (error) {
            setMessage('An error occurred. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='flex h-screen w-screen items-center justify-center bg-[#1c1c1c]'>
            <div className='bg-[#2c2c2c] p-10 rounded-xl w-full max-w-md'>
                <h2 className='text-2xl font-bold text-white mb-2'>Reset Password</h2>
                <p className='text-gray-400 text-sm mb-8'>Enter your new password below.</p>

                {message ? (
                    <div className='text-center'>
                        <p className='text-emerald-400 mb-4'>{message}</p>
                        <button onClick={onBack} className='bg-emerald-500 text-white py-2 px-6 rounded'>
                            Go to Login
                        </button>
                    </div>
                ) : (
                    <form onSubmit={submitHandler} className='flex flex-col gap-5'>
                        <div>
                            <label className='text-sm text-gray-300 mb-1 block'>New Password</label>
                            <input
                                type='password'
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder='••••••••'
                                required
                                className='w-full bg-transparent border border-gray-500 rounded px-4 py-2 text-white outline-none focus:border-emerald-400'
                            />
                        </div>
                        <div>
                            <label className='text-sm text-gray-300 mb-1 block'>Confirm Password</label>
                            <input
                                type='password'
                                value={confirm}
                                onChange={(e) => setConfirm(e.target.value)}
                                placeholder='••••••••'
                                required
                                className='w-full bg-transparent border border-gray-500 rounded px-4 py-2 text-white outline-none focus:border-emerald-400'
                            />
                        </div>
                        <button
                            type='submit'
                            disabled={loading}
                            className='bg-emerald-500 hover:bg-emerald-600 text-white py-2 rounded font-medium disabled:opacity-50'
                        >
                            {loading ? 'Resetting...' : 'Reset Password'}
                        </button>
                    </form>
                )}
            </div>
        </div>
    )
}

export default ResetPassword