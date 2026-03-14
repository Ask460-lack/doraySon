"use client"
import React from 'react'
import Logo from "./components/Logo2.jpeg"
import Image from 'next/image'
import Link from 'next/link'



function Header() {
  return (

 <div className="w-full flex flex-col lg:flex-row lg:mb-10 lg:justify-between bg-gray-100 lg:gap-x-5 lg:p-5">
  <Link href="/" className='flex flex-col lg:flex-row lg:justify-start hover:scale-105 active:scale-100 duration-300'>

 <div className='w-screen lg:w-fit flex justify-center'>
  <Image src={Logo} className='w-20 h-20 lg:w-30 lg:h-30 flex justify-center '></Image>
  </div> 

  <div className='w-screen lg:w-fit flex justify-center lg:items-left '>
  <div className='items-center lg:flex lg:justify-center  flex mx-auto'>
        <div className='text-black'>
            <h2 className='border-b-4 out font-bold lg:text-2xl'><span className='text-red-700'>TABELA</span> <span className='text-black'>ve </span> <span className='text-red-700'>DİJİTAL BASKI</span></h2>
            <h3 className='mx-auto w-fit lg:text-xl tracking-widest'>www.dorayreklam.com</h3>
        </div>
  </div>
  </div>
  </Link> 
  <div className='tracking-widest font-light text-xl lg:text-2xl text-black text-center lg:my-auto pb-1'>Markanıza değer katar</div>
   </div>

  )
}

export default Header
