import React from 'react'

const CompleteTask = ({data}) => {
  return (
    <div className='ml-5 flex-shrink-0 h-[300px] w-[300px] p-5 bg-blue-400 rounded-xl'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-teal-600 text-lime-300 text-sm px-3 py-1 rounded-md'>{data.category}</h3>
                <h4 className='text-sm'>{data.date}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{data.title}</h2>
            <p className='text-sm mt-2'>
                {data.description}
            </p>

            <div className='mt-4'>
                <button className='bg-green-500 py-1 px-2 text-sm'>Completed</button>
            </div>
        </div>

  )
}

export default CompleteTask

