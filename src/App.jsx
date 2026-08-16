import React, { useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import ForgotPassword from './components/Auth/ForgotPassword'
import ResetPassword from './components/Auth/ResetPassword'
import { loginAPI } from "./utils/api.js";

const App = () => {
    const [user, setUser] = useState(null)
    const [loggedInUserData, setLoggedInUserData] = useState(null)
    const [page, setPage] = useState('login') // login | forgot | reset

    useEffect(() => {
        if (window.location.pathname.startsWith('/reset-password/')) {
            setPage('reset')
            return
        }

        // Restore session on refresh
        const token = localStorage.getItem('token')
        const savedUser = localStorage.getItem('loggedInUser')
        if (token && savedUser) {
            const parsed = JSON.parse(savedUser)
            setUser(parsed.role)
            setLoggedInUserData(parsed.data)
        }
    }, [])

    const handleLogin = async (email, password) => {
        try {
            const data = await loginAPI(email, password)

            if (data.token) {
                localStorage.setItem('token', data.token)
                localStorage.setItem('loggedInUser', JSON.stringify({ role: data.role, data: data.data }))
                setUser(data.role)
                setLoggedInUserData(data.data)
            } else {
                alert(data.message || 'Login failed')
            }
        } catch (error) {
            alert('An error occurred during login. Please try again.')
            console.error('Login error:', error)
        }
    }

    const handleLogout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('loggedInUser')
        setUser(null)
        setLoggedInUserData(null)
        setPage('login')
        window.history.pushState({}, '', '/')
    }

    // Show reset password page if URL has reset token
    if (page === 'forgot') return <ForgotPassword onBack={() => { setPage('login'); window.history.pushState({}, '', '/'); }} />
    if (page === 'reset') return <ResetPassword onBack={() => { setPage('login'); window.history.pushState({}, '', '/'); }} />

    if (!user) {
        return (
            <Login
                handleLogin={handleLogin}
                onForgotPassword={() => { setPage('forgot'); window.history.pushState({}, '', '/forgot'); }}
            />
        )
    }

    if (user === 'admin') return <AdminDashboard data={loggedInUserData} onLogout={handleLogout} />
    if (user === 'employee') return <EmployeeDashboard data={loggedInUserData} onLogout={handleLogout} />

    return null
}

export default App