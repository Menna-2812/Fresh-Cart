import React from 'react'
import Image from 'next/image'
import ErrorImg from "./../../public/assets/screens/404.jpg"
const ErrorPage = () => {
  return (
    <div className='flex items-center lg:pt-10 sm:pt-16 '>
      <Image src={ErrorImg} alt="ErrorImg" className='w-full pt-10'/>
    </div>
  )
}

export default ErrorPage
