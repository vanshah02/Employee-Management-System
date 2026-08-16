import React from 'react'

const Header = ({ data, onLogout }) => {
    return (
        <div className='flex items-end justify-between'>
            <h1 className='text-2xl font-medium text-white'>
                Hello <br />
                <span className='text-3xl font-semibold'>{data?.name}!</span>
            </h1>
            <button
                onClick={onLogout}
                className='bg-red-600 hover:bg-red-700 text-lg font-medium text-white px-5 py-2 rounded-lg'
            >
                Log Out
            </button>
        </div>
    )
}

export default Header