import React from 'react'
import { BiSolidPhoneCall } from "react-icons/bi";
import { FaWhatsapp } from "react-icons/fa";



function Ara() {
  return (
    <div className='py-15 flex flex-col w-full h-full justify-center items-center gap-y-10'>
      <div className=' flex w-15 h-15 rounded-full bg-red-400 justify-center items-center text-2xl'><BiSolidPhoneCall/></div>
      <div className='flex flex-col gap-y-5'>
        <h2 className=' flex font-semibold tracking-wide justify-center'>Tasarım ve Fiyat için Arayınız</h2>
        <p>Profesyonel ekibimizle markanıza değer katıyoruz.</p>
        <p>Doray Reklam – Güvenilir hizmet, kalıcı çözümler.</p>
        <p className='flex justify-center font-bold text-3xl tracking-wide'>+ 90 542 502 91 58</p>
      </div>
    <a href="https://wa.me/905425029158?text=Merhaba" target='blank' className='flex flex-col items-center gap-y-3'>Whatsapp iletişim için <FaWhatsapp className='bg-green-500 w-15 h-15 rounded-full text-white font-extrabold hover:bg-green-400 duration-300 hover:scale-105 p-2 active:scale-100'/></a>
    </div>
  )
}

export default Ara