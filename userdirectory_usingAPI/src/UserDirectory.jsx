import React, { useEffect, useState } from 'react'
import UserCard from './UserCard';

const UserDirectory = () => {
    const[users, setUsers] = useState([]);

    useEffect(()=>{
        fetch("https://randomuser.me/api/?results=12")
        .then((res)=>res.json())
        .then((data)=>setUsers(data.results));
    },[]);
  return (
    
    <div className='p-5 bg-green-100'>
      <h1 className='text-center text-5xl font-bold mb-7 text-white bg-black p-6'>User Directory</h1>
      <div className='grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:grid '>
        {users.map((user,index)=>(
            <UserCard key={index} user={user} />

        ))}
      </div>
    </div>
    
  )
}

export default UserDirectory
