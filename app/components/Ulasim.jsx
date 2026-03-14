import Link from 'next/link'
import React from 'react'
import { GrInstagram } from "react-icons/gr";


function Ulasim() {
  return (
    <div className='w-full h-full flex flex-col lg:flex-row '>
      <div className='w-full lg:w-1/2 '>
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3058.7095456378925!2d32.657352575458745!3d39.94788618404233!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d33762e8c9208b%3A0x4dc5a9313db4b565!2sKaz%C4%B1m%20Karabekir%2C%202061.%20Cad.%2C%2006794%20Etimesgut%2FAnkara!5e0!3m2!1str!2str!4v1768394371388!5m2!1str!2str"
        className='w-full h-full'
        ></iframe>
      </div>
      
      <div className='flex w-full lg:w-1/2 h-full flex-col justify-center items-center gap-5 bg-linear-to-r from-amber-50 to-red-900 pt-3'>
        <div className='flex flex-col justify-center mx-15'>
            <h2 className='border-b-2 font-bold tracking-wide text-center'>Adres</h2>
            <p className='flex justify-center'>Kazım Karabekir Mahallesi 2061. Cadde No:8/C Etimesgut/ANKARA</p>
        </div>
        <div>
            <h2 className='border-b-2 font-bold tracking-wide text-center'>E-mail</h2>
            <p>dorayreklam@gmail.com</p>
        </div>
        <div className='border-b-2 font-bold tracking-wide hover:scale-110 hover:text-amber-50 duration-500 '><Link href="/iletisim">İletişim için tıklayınız.</Link></div>
        <Link href="https://www.instagram.com/dorayreklam/" target='blank'><GrInstagram className='border-b-2 font-bold tracking-wide hover:scale-150 hover:text-amber-50 duration-500 cursor-pointer mb-5 h-7 w-7'/></Link>
      </div>

    </div>
  )
}

export default Ulasim
