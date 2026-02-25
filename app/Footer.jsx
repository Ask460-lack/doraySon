import React from 'react'
import lg from "./aras.png.jpg"
import Image from 'next/image'

function Footer() {
  return (
    <div className='w-full h-80 flex flex-row bg-linear-to-t from-gray-500 to-amber-50  bg-clip-content'>
        <div className='w-1/2 h-full flex flex-col justify-center items-center'>
            <Image src={lg} className='rounded-b-full w-25 h-25' alt='*'></Image>
            <div>
            <div className=''>
            <h2 className='border-b-5 font-bold text-2xl lg:text-6xl bg-linear-to-r from-red-950 to-red-300 text-transparent bg-clip-text ing-wide'>DORAY REKLAM
            <div className='w-full h-3 bg-linear-to-r from-red-950 to-red-300 rounded-4xl'></div>
            </h2>
            <h3 className='flex justify-center text-xl lg:text-3xl font-medium bg-linear-to-r from-red-950 to-red-300 text-transparent bg-clip-text'>Tabela ve Dijital Baskı</h3>
            </div>
        </div>
        </div>
        <div className='flex flex-row justify-center items-center lg:gap-10 gap-3 w-1/2'> 
        <div className='border-b-2 font-bold tracking-wide'>Çalışma Saatleri</div>
        <ul className='flex flex-col justify-center items-left lg:items-center '>
            <li>Pazartesi-Cumartesi: 09.00 - 19.00</li>
            <li>Pazar: Kapalı</li>
        </ul>
        </div>
    </div>
  )
}

export default Footer
