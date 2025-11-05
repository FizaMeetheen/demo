import React, { useEffect, useState } from 'react'

function Home() {
    const [username , setUsername] = useState("")
   useEffect(()=>{
    const user = JSON.parse(sessionStorage.getItem("user"))
    if(user){
        setUsername(user.username)
    }

   },[])
  return (
    <>
    <div className='p-32 '>
        <h1 className='text-3xl text-blue-900 font-bold'>Welcome <span>{username}</span></h1>
        </div>
        </>
  )
}

export default Home