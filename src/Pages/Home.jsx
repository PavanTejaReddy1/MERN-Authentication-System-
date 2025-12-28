import React from 'react'
import Logout from '../Components/Logout'

export default function Home() {
  return (
    <div className='relative h-screen w-[100vw] flex flex-col justify-center items-center'>
      <Logout />
      Welcome to Instagram
    </div>
  )
}
