import React from 'react'
import lg from "../aras.png.jpg"
import Image from 'next/image'

function Hakkimizda() {
  return (
    <div className='flex flex-col md:flex-row justify-center items-center py-30 px-30 gap-x-15  gap-y-10 bg-amber-50 bg-linear-to-tl from-amber-50 to-red-900'>
      <Image src={lg} className=' rounded-b-full w-full h-full lg:w-1/2 lg:h-1/2'></Image>
      <div className='h-full'>
        <h1 className='font-extrabold'>HAKKIMIZDA</h1>
        <p className='my-2.5'>Ankara Reklam Çözümleri - <span className='font-bold'>DORAY REKLAM</span></p>
        <p className='my-5'>Doray Reklam, Ankara merkezli bir reklam firması olarak, markaların ihtiyaç duyduğu yaratıcı ve etkili reklam çözümlerini kaliteli hizmet anlayışıyla sunar. Kurulduğumuz günden bu yana, tabela sistemlerinden dijital baskıya, promosyon ürünlerinden fuar ve etkinlik standlarına kadar geniş bir alanda kaliteli hizmet vermekteyiz.</p>
        <h2 className='font-bold'>Neler Yapıyoruz?</h2>
        <ul className=''>
            <li className='my-2.5'>Işıklı ve ışıksız tabela üretimi</li>
            <li className='my-2.5'>Dijital baskı çözümleri (folyo, branda, afiş, sticker, duratrans)</li>
            <li className='my-2.5'>Fuar standları ve etkinlik çözümleri</li>
            <li className='my-2.5'>Promosyon ürünleri (ajanda, kalem, çanta)</li>
            <li className='my-2.5'>Kurumsal matbaa hizmetleri (kartvizit, broşür, antetli kağıt)</li>
            <li className='my-2.5'>Bayrak ve flama üretimi (makam, masa ve yelken bayrakları)</li>
        </ul>
      </div>
    </div>
  )
}

export default Hakkimizda
