import React from 'react'

const NewTask = ({ data, taskId, onAccept }) => {
    return (
        <div className='ml-5 flex-shrink-0 h-[300px] w-[300px] p-5 bg-red-400 rounded-xl'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-teal-600 text-lime-300 text-sm px-3 py-1 rounded-md'>{data.category}</h3>
                <h4 className='text-sm'>{data.date}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{data.title}</h2>
            <p className='text-sm mt-2'>{data.description}</p>
            <div className='mt-4'>
                <button onClick={() => onAccept(taskId)}
                    className='bg-green-500 hover:bg-green-600 text-white py-1 px-2 text-sm rounded'>
                    Accept Task
                </button>
            </div>
        </div>
    )
}

export default NewTask