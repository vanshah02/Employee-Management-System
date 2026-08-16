import React, { useState } from 'react'
import Header from '../Other/Header'
import CreateTask from '../Other/CreateTask'
import AllTask from '../Other/AllTask'
import AddUser from '../Other/AddUser'

const AdminDashboard = ({ data, onLogout }) => {
    const [refreshTrigger, setRefreshTrigger] = useState(0)
    const [activeTab, setActiveTab] = useState('tasks') // tasks | addUser

    const handleTaskCreated = () => {
        setRefreshTrigger(prev => prev + 1)
    }

    return (
        <div className='min-h-screen w-full p-7 bg-[#1C1C1C]'>
            <Header data={data} onLogout={onLogout} />

            {/* Tabs */}
            <div className='flex gap-4 mt-6'>
                <button
                    onClick={() => setActiveTab('tasks')}
                    className={`px-5 py-2 rounded text-sm font-medium ${activeTab === 'tasks' ? 'bg-emerald-500 text-white' : 'bg-[#2c2c2c] text-gray-400'}`}>
                    Task Management
                </button>
                <button
                    onClick={() => setActiveTab('addUser')}
                    className={`px-5 py-2 rounded text-sm font-medium ${activeTab === 'addUser' ? 'bg-emerald-500 text-white' : 'bg-[#2c2c2c] text-gray-400'}`}>
                    Add Employee / Admin
                </button>
            </div>

            {activeTab === 'tasks' && (
                <>
                    <CreateTask onTaskCreated={handleTaskCreated} />
                    <AllTask refreshTrigger={refreshTrigger} />
                </>
            )}

            {activeTab === 'addUser' && <AddUser />}
        </div>
    )
}

export default AdminDashboard