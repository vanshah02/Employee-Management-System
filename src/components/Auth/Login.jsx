import React, { useState } from 'react'

const Login = ({ handleLogin, onForgotPassword }) => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)

    const submitHandler = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            await handleLogin(email, password)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='flex h-screen w-screen items-center justify-center bg-[#1c1c1c]'>
            <div className='bg-[#2c2c2c] p-10 rounded-xl w-full max-w-md'>
                <h2 className='text-3xl font-bold text-white mb-2'>EMS Login</h2>
                <p className='text-gray-400 text-sm mb-8'>Employee Management System</p>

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
                    <div>
                        <label className='text-sm text-gray-300 mb-1 block'>Password</label>
                        <input
                            type='password'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder='••••••••'
                            required
                            className='w-full bg-transparent border border-gray-500 rounded px-4 py-2 text-white outline-none focus:border-emerald-400'
                        />
                    </div>

                    <button
                        type='submit'
                        disabled={loading}
                        className='bg-emerald-500 hover:bg-emerald-600 text-white py-2 rounded font-medium mt-2 disabled:opacity-50'
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>

                    <button
                        type='button'
                        onClick={onForgotPassword}
                        className='text-sm text-gray-400 hover:text-emerald-400 text-center'
                    >
                        Forgot password?
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Login