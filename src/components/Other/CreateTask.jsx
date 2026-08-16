import React, { useState } from 'react'
import { createTaskAPI } from '../../utils/api.js'

const CreateTask = ({ onTaskCreated }) => {
    const [tasktitle, setTaskTitle] = useState('')
    const [taskdescription, setTaskDescription] = useState('')
    const [taskdate, setTaskDate] = useState('')
    const [taskcategory, setTaskCategory] = useState('')
    const [assignTo, setAssignTo] = useState('')
    const [loading, setLoading] = useState(false)

    const submitHandler = async (e) => {
        e.preventDefault()
        setLoading(true)

        const data = await createTaskAPI(assignTo, tasktitle, taskdescription, taskdate, taskcategory)

        if (data.employee) {
            alert(`Task "${tasktitle}" assigned to ${assignTo}! Email sent to employee.`)
            if (onTaskCreated) onTaskCreated()
            setTaskTitle(''); setTaskDescription(''); setTaskDate('')
            setTaskCategory(''); setAssignTo('')
        } else {
            alert(data.message || 'Failed to assign task')
        }

        setLoading(false)
    }

    return (
        <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>
            <form onSubmit={submitHandler} className="flex flex-wrap w-full items-start justify-between">
                <div className='w-1/2'>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Task Title</h3>
                        <input value={tasktitle} onChange={(e) => setTaskTitle(e.target.value)}
                            className='text-sm py-1 p-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4 text-white'
                            type='text' placeholder='task title' required />
                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Date</h3>
                        <input value={taskdate} onChange={(e) => setTaskDate(e.target.value)}
                            className='text-sm py-1 p-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4 text-white'
                            type='date' required />
                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Assign To</h3>
                        <input value={assignTo} onChange={(e) => setAssignTo(e.target.value)}
                            className='text-sm py-1 p-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4 text-white'
                            type='text' placeholder='employee name' required />
                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Category</h3>
                        <input value={taskcategory} onChange={(e) => setTaskCategory(e.target.value)}
                            className='text-sm py-1 p-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4 text-white'
                            type='text' placeholder='design/dev/UI' required />
                    </div>
                </div>
                <div className='w-2/5 flex flex-col items-start'>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
                    <textarea value={taskdescription} onChange={(e) => setTaskDescription(e.target.value)}
                        className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400 text-white'
                        required></textarea>
                    <button disabled={loading}
                        className='bg-emerald-400 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full disabled:opacity-50'>
                        {loading ? 'Assigning...' : 'Create Task'}
                    </button>
                </div>
            </form>
        </div>
    )
}

export default CreateTask