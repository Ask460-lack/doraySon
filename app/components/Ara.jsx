import React from 'react'
import { BiSolidPhoneCall } from "react-icons/bi";


function Ara() {
  return (
    <div className='py-30 flex flex-col w-full h-full justify-center items-center gap-y-10'>
      <div className=' flex w-10 h-10 rounded-full bg-red-400 justify-center items-center text-2xl'><BiSolidPhoneCall/></div>
      <div className='flex flex-col gap-y-5'>
        <h2 className=' flex font-semibold tracking-wide justify-center'>Tasarım ve Fiyat için Arayınız</h2>
        <p>Profesyonel ekibimizle markanıza değer katıyoruz.</p>
        <p>Doray Reklam – Güvenilir hizmet, kalıcı çözümler.</p>
        <p className='flex justify-center font-bold text-3xl tracking-wide'>+ 90 542 502 91 58</p>
      </div>
    </div>
  )
}

export default Ara