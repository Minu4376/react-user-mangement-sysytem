import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
 const location = useLocation();

  const isActive = (path) => location.pathname === path;
  return (
    <nav className='flex justify-between items-center px-10 py-4 bg-linear-to-r from-blue-600 to-blue-400 text-white shadow-lg '>
     <div className='flex items-center gap-3'>
        <img className='w-20 h-20 rounded-lg shadow-md' src="icons8-user-group-94.png" alt="Zstrore logo" />
        <h1 className='text-3xl font-bold  italic'>UserList</h1>
      </div>
      <ul className=' text-lg flex justify-between gap-8'>


        <li className='hover:text-fuchsia-300 transition-colors cursor-pointer'>
          <Link className={`${
              isActive("/") 
                ? "text-blue-900 font-semibold border-b-2 border-blue-900"
                : "text-white hover:text-blue-600"
            }`} to='/'>Home</Link>
        </li>
        <li className='hover:text-fuchsia-300 transition-colors cursor-pointer'>
          <Link className={`${
              isActive("/about") 
                ? "text-blue-900 font-semibold border-b-2 border-blue-900"
                : "text-white hover:text-blue-600"
            }`} to='/about'> About</Link>
        </li>
        <li className='hover:text-fuchsia-300 transition-colors cursor-pointer'>
          <Link className={`${
              isActive("/users") 
                ? "text-blue-900 font-semibold border-b-2 border-blue-900"
                : "text-white hover:text-blue-600"
            }`} to='/users'> users</Link>

        </li>

      </ul>
    </nav>
  )
}

export default Navbar