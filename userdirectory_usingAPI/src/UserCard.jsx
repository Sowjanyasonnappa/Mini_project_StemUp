import React from 'react'

const UserCard = ({user}) => {
  return (

        <div className="bg-pink-100 rounded-lg shadow-md p-4 w-full max-w-XS border-3 ">
        <img src={user.picture.large} 
        alt={`${user.name.first} ${user.name.last}`} 
        className='rounded-full w-24 h-24 mx-auto border-2'/>
        <h2 className='text-lg font-semibold text-center mt-4'>
            {user.name.first}{user.name.last}
        </h2>
        <p className='text-black-600 text-center'>Email: {user.email}</p>
        <p className='text-black-600 text-center'>Gender: {user.gender}</p>
        <p className='text-black-600 text-center'>Age: {user.dob.age}</p>
        <p className='text-black-600 text-center'>Phone no: {user.phone}</p>
        <p className='text-black-600 text-center'>Country: {user.location.country}</p>
    </div>
  )
}

export default UserCard
