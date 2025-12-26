import React from 'react'
import { userData } from '../data/userData'
import User from './User'
const Users = () => {
  return (
    <div className='px-10 py-8'>
      <h1 className='text-4xl font-extrabold text-center bg-linear-to-r from-blue-400 to-blue-600 text-transparent bg-clip-text mb-8'>
        Users
      </h1>
      <div className='grid grid-col-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
        {
          userData.map(
            (p) => (
              <User key={p.id}
                name={p.name}
                email={p.email}
                image={p.image}
                id={p.id}
              />
            )
          )
        }
      </div>
    </div>
  )
}

export default Users