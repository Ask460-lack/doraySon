"use client"
import React from 'react'
import lg from "./aras.png.jpg"
import Image from 'next/image'
import Link from 'next/link'




function Header() {
  return (
    

 <div className="w-full flex flex-col items-center gap-y-0 justify-center bg-linear-to-b from-gray-500 to-amber-50 text-transparent bg-clip-content">

      <div className=''>
      <Link href="/"><div className='items-center lg:flex lg:justify-center pt-5 flex gap-3 active:scale-100 hover:scale-110 duration-300'>
        <Image src={lg} className='rounded-b-full w-15 h-15' alt='*'></Image>
        <div className='text-indigo-900'>
            <h2 className='border-b-4 font-bold text-2xl'><span className='text-red-700'>DORAY</span> <span className='text-amber-50'>REKLAM</span></h2>
            <h3 className='ml-3'>Tabela ve Dijital Baskı</h3>
        </div>
      </div>
      </Link>
   
      <div className='mb-10 lg:flex lg:flex-row lg:space-x-50 lg:justify-center space-5'>
      <div className='relative flex md:flex-col my-5 lg:w-45 '>
        <Link href="/digital" className='w-full '>
        <div  className='absolute w-full text-center  text-2xl font-bold  text-indigo-900  hover:text-red-700 hover:scale-120 duration-300 active:scale-100 '>
          DİJİTAL BASKI</div>
        </Link>
      </div>
      <div className='relative flex flex-row md:flex-col justify-center items-center text-center py-3'>
        <Link href="/fuar" className='w-full'>
        <div  className='absolute w-full text-center text-2xl font-bold  text-indigo-900 active:scale-100 hover:text-red-700 hover:scale-120 duration-300 '>
          FUAR</div>
        </Link>
      </div>
      <div className='relative flex md:flex-col my-5 '>
        <Link href="/tabela" className='w-full'>
        <div  className='absolute w-full text-center text-2xl font-bold active:scale-100 text-indigo-900 mb-10 hover:text-red-700 hover:scale-120 duration-300 lg:ml-15'>
          TABELA</div>
        </Link>
      </div>
      <div className='relative flex md:flex-col my-5'>
        <Link href="/tabela" className='w-full'>
        <div  className='absolute w-full text-center text-2xl font-bold active:scale-98 text-indigo-900 mb-10 hover:text-red-700 hover:scale-120 duration-300 '>
        </div>
        </Link>
      </div>
     </div> 
   
      </div>
    </div>

  )
}

export default Header
