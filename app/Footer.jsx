import React from 'react'
import Image from 'next/image'
import Logo from "./components/Logo2.jpeg"

function Footer() {
  return (


    <div className='w-full h-full flex flex-row py-5 bg-gray-100 '>

        <div className='w-1/2 h-full flex flex-col justify-center lg:pt-0 items-center mx-5 '>

            <div>
                 <Image src={Logo} className='w-20 lg:w-30 h-20 lg:h-30 flex justify-center '></Image>
            </div>

             <div className='w-screen lg:w-fit flex justify-center lg:items-left '>
                <div className='items-center lg:flex lg:justify-center  flex gap-3 '>
                <div className='text-black'>
                    <h2 className='border-b-4 out font-bold lg:text-2xl'><span className='text-red-700'>TABELA</span> <span className='text-black'>ve </span>  <span className='text-red-700'>DİJİTAL BASKI</span></h2>
                    <h3 className='mx-auto w-fit lg:text-xl tracking-widest'>www.dorayreklam.com</h3>
                 </div>
                </div>
            </div>
        </div>

        <div className='flex flex-row justify-center items-center w-1/2 ml-3 mr-2'> 
        <ul className='flex flex-col justify-center items-left lg:items-center gap-y-2 lg:text-xl '>
            <li className='border-b-2 font-bold tracking-wide'>Çalışma Saatleri </li>
            <li>Pazartesi-Cumartesi: 09.00 - 19.00</li>
            <li>Pazar: Kapalı</li>
        </ul>
        </div>

    </div>
  )
}

export default Footer
