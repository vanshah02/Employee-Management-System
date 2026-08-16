const BASE_URL = 'http://localhost:8000/api'

const getHeaders = () => ({
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('token')}`
})

// AUTH
export const loginAPI = async (email, password) => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    })
    return res.json()
}

export const forgotPasswordAPI = async (email) => {
    const res = await fetch(`${BASE_URL}/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
    })
    return res.json()
}

export const resetPasswordAPI = async (token, password, role) => {
    const res = await fetch(`${BASE_URL}/auth/reset-password/${token}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password, role })
    })
    return res.json()
}

export const registerEmployeeAPI = async (name, email, password,department) => {
    const res = await fetch(`${BASE_URL}/auth/register-employee`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ name, email, password, department })
    })
    return res.json()
}

export const registerAdminAPI = async (name, email, password) => {
    const res = await fetch(`${BASE_URL}/auth/register-admin`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ name, email, password })
    })
    return res.json()
}

// TASKS
export const getAllEmployeesAPI = async () => {
    const res = await fetch(`${BASE_URL}/tasks/employees`, {
        headers: getHeaders()
    })
    return res.json()
}

export const createTaskAPI = async (employeeName, title, description, date, category) => {
    const res = await fetch(`${BASE_URL}/tasks/create`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ employeeName, title, description, date, category })
    })
    return res.json()
}

export const acceptTaskAPI = async (taskId) => {
    const res = await fetch(`${BASE_URL}/tasks/${taskId}/accept`, {
        method: 'PATCH',
        headers: getHeaders()
    })
    return res.json()
}

export const completeTaskAPI = async (taskId) => {
    const res = await fetch(`${BASE_URL}/tasks/${taskId}/complete`, {
        method: 'PATCH',
        headers: getHeaders()
    })
    return res.json()
}

export const failTaskAPI = async (taskId) => {
    const res = await fetch(`${BASE_URL}/tasks/${taskId}/fail`, {
        method: 'PATCH',
        headers: getHeaders()
    })
    return res.json()
}

export const editTaskAPI = async (employeeId, taskId, updates) => {
    const res = await fetch(`${BASE_URL}/tasks/${employeeId}/${taskId}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(updates)
    })
    return res.json()
}

export const deleteTaskAPI = async (employeeId, taskId) => {
    const res = await fetch(`${BASE_URL}/tasks/${employeeId}/${taskId}`, {
        method: 'DELETE',
        headers: getHeaders()
    })
    return res.json()
}