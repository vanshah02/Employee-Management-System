import React from 'react'
import ActiveTask from './ActiveTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'
import { acceptTaskAPI, completeTaskAPI, failTaskAPI } from '../../utils/api.js'

const TaskList = ({ data, onDataChange }) => {

    const handleAccept = async (taskId) => {
        const result = await acceptTaskAPI(taskId)
        if (result.employee) onDataChange(result.employee)
    }

    const handleMarkCompleted = async (taskId) => {
        const result = await completeTaskAPI(taskId)
        if (result.employee) onDataChange(result.employee)
    }

    const handleMarkFailed = async (taskId) => {
        const result = await failTaskAPI(taskId)
        if (result.employee) onDataChange(result.employee)
    }

    return (
        <div id='tasklist' className='h-[55%] overflow-x-auto flex items-center justify-start gap-5 flex-nowrap w-full mt-10'>

            {data.tasks.map((elem) => elem.active
                ? <ActiveTask key={elem._id} data={elem} taskId={elem._id}
                    onMarkCompleted={handleMarkCompleted} onMarkFailed={handleMarkFailed} />
                : null)}

            {data.tasks.map((elem) => elem.newTask
                ? <NewTask key={elem._id} data={elem} taskId={elem._id}
                    onAccept={handleAccept} />
                : null)}

            {data.tasks.map((elem) => elem.completed
                ? <CompleteTask key={elem._id} data={elem} />
                : null)}

            {data.tasks.map((elem) => elem.failed
                ? <FailedTask key={elem._id} data={elem} />
                : null)}
        </div>
    )
}

export default TaskList