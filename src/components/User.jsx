import React from 'react'
import { Link } from 'react-router-dom'

const User = ({name,email,image,id}) => {
  return (
          <div className='bg-white/90 backdrop-blur-md border border-blue-800 shadow-xl rounded-2xl p-4 flex-col h-full transform hover:translate-y-2 hover:shadow-blue-400 transition-all duration-300 gap-2'>
            <img className='"h-24 w-24 rounded-lg border-2 border-gray-300' src={image} alt={name} />
            <h1 className='text-2xl text-blue-900 text-justify'>{name}</h1>
            <h3 className=''>{email}</h3>
            <Link to={`/users/${id}`}><button className="mt-auto w-full rounded-lg bg-gradient-to-r from-blue-500  to-blue-300 text-white py-2">
                View Details</button></Link>



        </div>
  )
}

export default User