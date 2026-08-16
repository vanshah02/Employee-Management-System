import React, { useState } from 'react'
import Header from '../Other/Header'
import TaskListNumber from '../Other/TaskListNumber'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = ({ data: initialData, onLogout }) => {
    const [employeeData, setEmployeeData] = useState(initialData)

    const handleDataChange = (updatedEmployee) => {
        setEmployeeData(updatedEmployee)
        // Keep session in sync
        const saved = JSON.parse(localStorage.getItem('loggedInUser'))
        localStorage.setItem('loggedInUser', JSON.stringify({ ...saved, data: updatedEmployee }))
    }

    return (
        <div className='p-10 bg-[#1C1C1C] min-h-screen'>
            <Header data={employeeData} onLogout={onLogout} />
            <TaskListNumber data={employeeData} />
            <TaskList data={employeeData} onDataChange={handleDataChange} />
        </div>
    )
}

export default EmployeeDashboard