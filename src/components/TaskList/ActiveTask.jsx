import React from 'react'

const ActiveTask = ({ data, taskId, onMarkCompleted, onMarkFailed }) => {
    return (
        <div className='ml-5 flex-shrink-0 h-[300px] w-[300px] p-5 bg-yellow-400 rounded-xl'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-teal-600 text-lime-300 text-sm px-3 py-1 rounded-md'>{data.category}</h3>
                <h4 className='text-sm'>{data.date}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{data.title}</h2>
            <p className='text-sm mt-2'>{data.description}</p>
            <div className='flex justify-between mt-4'>
                <button onClick={() => onMarkCompleted(taskId)}
                    className='bg-green-600 hover:bg-green-700 text-white py-1 px-2 text-sm rounded'>
                    Mark as Completed
                </button>
                <button onClick={() => onMarkFailed(taskId)}
                    className='bg-red-800 hover:bg-red-900 text-white py-1 px-2 text-sm rounded'>
                    Mark as Failed
                </button>
            </div>
        </div>
    )
}

export default ActiveTask