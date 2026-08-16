import React, { useEffect, useState } from 'react'
import { getAllEmployeesAPI, deleteTaskAPI, editTaskAPI } from '../../utils/api.js'

const AllTask = ({ refreshTrigger }) => {
    const [employees, setEmployees] = useState([])
    const [editingTask, setEditingTask] = useState(null) // { employeeId, taskId, task }

    const fetchEmployees = async () => {
        const data = await getAllEmployeesAPI()
        if (Array.isArray(data)) setEmployees(data)
    }

    useEffect(() => {
        fetchEmployees()
    }, [refreshTrigger])

    const handleDelete = async (employeeId, taskId) => {
        if (!confirm('Delete this task?')) return
        await deleteTaskAPI(employeeId, taskId)
        fetchEmployees()
    }

    const handleEditSave = async () => {
        const { employeeId, taskId, task } = editingTask
        await editTaskAPI(employeeId, taskId, {
            title: task.title,
            description: task.description,
            date: task.date,
            category: task.category
        })
        setEditingTask(null)
        fetchEmployees()
    }

    return (
        <div className='bg-[#1c1c1c] p-5 mt-5 rounded'>
            {/* Edit Modal */}
            {editingTask && (
                <div className='fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50'>
                    <div className='bg-[#2c2c2c] p-6 rounded-xl w-full max-w-md'>
                        <h3 className='text-white text-lg font-semibold mb-4'>Edit Task</h3>
                        {['title', 'description', 'date', 'category'].map(field => (
                            <div key={field} className='mb-3'>
                                <label className='text-gray-400 text-sm capitalize'>{field}</label>
                                <input
                                    type={field === 'date' ? 'date' : 'text'}
                                    value={editingTask.task[field]}
                                    onChange={(e) => setEditingTask(prev => ({
                                        ...prev,
                                        task: { ...prev.task, [field]: e.target.value }
                                    }))}
                                    className='w-full bg-transparent border border-gray-500 rounded px-3 py-1 text-white mt-1 outline-none'
                                />
                            </div>
                        ))}
                        <div className='flex gap-3 mt-4'>
                            <button onClick={handleEditSave} className='bg-emerald-500 text-white px-4 py-2 rounded flex-1'>Save</button>
                            <button onClick={() => setEditingTask(null)} className='bg-gray-600 text-white px-4 py-2 rounded flex-1'>Cancel</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Header Row */}
            <div className='flex items-center bg-red-400 text-white px-8 py-5 rounded-lg mb-4'>
            <h2 className='text-lg font-medium flex-1'>Employee</h2>
            <h2 className='text-lg font-medium flex-1'>Department</h2>
            <h2 className='text-lg font-medium flex-1 text-center'>New</h2>
            <h2 className='text-lg font-medium flex-1 text-center'>Active</h2>
            <h2 className='text-lg font-medium flex-1 text-center'>Completed</h2>
            <h2 className='text-lg font-medium flex-1 text-center'>Failed</h2>
            <h2 className='text-lg font-medium flex-1 text-center'>Tasks</h2>
            </div>

            <div className='max-h-80 overflow-auto'>
                {employees.map((emp) => (
                    <div key={emp._id}>
                        {/* Employee summary row */}
                        <div className='flex items-center bg-[#1c1c1c] border-2 border-emerald-500 rounded-lg px-8 py-4 mb-3'
>
    <h2 className='text-lg font-medium text-white flex-1 truncate'>
        {emp.name}
    </h2>

    <h2 className='text-lg font-medium text-pink-400 flex-1 truncate'>
        {emp.department}
    </h2>

    <h3 className='text-lg flex-1 text-center text-blue-400'>
        {emp.taskNumber.newTask}
    </h3>

    <h3 className='text-lg flex-1 text-center text-yellow-400'>
        {emp.taskNumber.active}
    </h3>

    <h3 className='text-lg flex-1 text-center text-white'>
        {emp.taskNumber.completed}
    </h3>

    <h3 className='text-lg flex-1 text-center text-red-400'>
        {emp.taskNumber.failed}
    </h3>

    <h3 className='text-lg flex-1 text-center text-gray-400'>
        {emp.tasks.length} total
    </h3>
</div>

                        {/* Individual tasks with edit/delete */}
                        {emp.tasks.map((task) => (
                            <div key={task._id} className='py-1 px-6 flex justify-between items-center border border-gray-700 rounded mb-1 ml-4'>
                                <span className='text-xs text-gray-300 w-2/5'>{task.title}</span>
                                <span className='text-xs text-gray-500 w-1/5'>{task.category}</span>
                                <span className={`text-xs w-1/5 ${task.completed ? 'text-green-400' : task.failed ? 'text-red-400' : task.active ? 'text-yellow-400' : 'text-blue-400'}`}>
                                    {task.completed ? 'Completed' : task.failed ? 'Failed' : task.active ? 'Active' : 'New'}
                                </span>
                                <div className='flex gap-2'>
                                    <button
                                        onClick={() => setEditingTask({ employeeId: emp._id, taskId: task._id, task: { ...task } })}
                                        className='text-xs bg-yellow-500 hover:bg-yellow-600 text-white px-2 py-1 rounded'>
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(emp._id, task._id)}
                                        className='text-xs bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded'>
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default AllTask