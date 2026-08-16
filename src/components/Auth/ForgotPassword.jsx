import React, { useState } from 'react'
import { forgotPasswordAPI } from '../../utils/api.js'

const ForgotPassword = ({ onBack }) => {
    const [email, setEmail] = useState('')
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')

    const submitHandler = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            const data = await forgotPasswordAPI(email)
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
                <h2 className='text-2xl font-bold text-white mb-2'>Forgot Password</h2>
                <p className='text-gray-400 text-sm mb-8'>Enter your email and we'll send a reset link.</p>

                {message ? (
                    <div className='text-emerald-400 text-center py-4'>{message}</div>
                ) : (
                    <form onSubmit={submitHandler} className='flex flex-col gap-5'>
                        <div>
                            <label className='text-sm text-gray-300 mb-1 block'>Email</label>
                            <input
                                type='email'
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder='you@example.com'
                                required
                                className='w-full bg-transparent border border-gray-500 rounded px-4 py-2 text-white outline-none focus:border-emerald-400'
                            />
                        </div>
                        <button
                            type='submit'
                            disabled={loading}
                            className='bg-emerald-500 hover:bg-emerald-600 text-white py-2 rounded font-medium disabled:opacity-50'
                        >
                            {loading ? 'Sending...' : 'Send Reset Link'}
                        </button>
                    </form>
                )}

                <button onClick={onBack} className='text-sm text-gray-400 hover:text-emerald-400 mt-6 block text-center w-full'>
                    ← Back to Login
                </button>
            </div>
        </div>
    )
}

export default ForgotPassword