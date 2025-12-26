import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { userData } from '../data/userData'
const Userdetails = () => {
  const { id } = useParams()
  const [user, setUser] = useState({})
  useEffect(() => {
    const data = userData.find(p => p.id == id)
    if (data) {
      console.log(data)
      setUser(data)
    }
  }, [])

return (
 <div className=" grid place-items-center">
  <div
    className="bg-white/90 backdrop-blur-md border border-blue-200
               shadow-xl rounded-2xl
               w-full max-w-md sm:max-w-lg md:max-w-xl
               min-h-[420px]
               p-6 md:p-8
               flex flex-col gap-4
               transform hover:-translate-y-2 hover:shadow-blue-600
               transition-all duration-300"
  >
    {/* Avatar */}
    <div className="flex justify-center">
      <img
        src={user?.image}
        alt={user?.name}
        className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28
                   rounded-full border-4 border-blue-600
                   shadow-md object-cover"
      />
    </div>

    {/* User Info */}
    <div className="text-center space-y-1">
      <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-blue-900">
        {user?.name}
      </h2>

      <p className="text-xs sm:text-sm text-gray-600 break-all">
        {user?.email}
      </p>
    </div>

    {/* Divider */}
    <hr className="border-blue-200" />

    {/* Address */}
    <div className="text-gray-700 text-xs sm:text-sm space-y-1 text-center sm:text-left">
      <h3 className="font-semibold text-blue-600 text-sm sm:text-base flex justify-center sm:justify-start gap-1">
        📍 Address
      </h3>

      <p>{user?.address?.street}</p>
      <p>{user?.address?.suite}</p>
      <p>
        {user?.address?.city} – {user?.address?.zipcode}
      </p>
    </div>
  </div>

  </div>
);


}

export default Userdetails