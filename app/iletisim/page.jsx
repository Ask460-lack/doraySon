import React from 'react'

function page() {
  return (

   <div className='relative mt-30 h-fit'>
    <form action="https://formspree.io/f/maqpbvpq" method="POST" className='flex flex-col py-10 w-screen gap-5'>
      <div className='flex w-full px-5 lg:px-30 gap-5'>
        <input type='text' name='isim' placeholder='İsim' className='border-black border-2 m-auto w-1/2 p-3'></input>
        <input type='text' name='e-posta' placeholder='E-posta adresi' className='border-black border-2 m-auto w-1/2 p-3'></input>
      </div>
      <div className='flex w-full px-5 lg:px-30 gap-5'>
        <input type='text' name='konu' placeholder='Konu' className='border-black border-2 m-auto w-1/2 p-3'></input>
        <input type='text' name='telefon' placeholder='Telefon Numarası' className='border-black border-2 m-auto w-1/2 p-3'></input>
      </div>
      <div className='flex w-full px-5 lg:px-30 gap-5'>
        <textarea placeholder='Mesajınızı giriniz..' className='border-black border-2 m-auto w-full p-3 resize-none'></textarea>
      </div >
      <div className='flex justify-center w-full px-30 gap-5 '>
      <button type='submit' className='bg-black text-amber-100 text-center tracking-[5] w-1/2 py-2 font-extrabold cursor-pointer hover:scale-105 duration-300 hover:text-red-700 rounded-4xl hover:bg-amber-100 shadow-2xl'>İLET</button>
      </div>
      <h2 className='absolute w-full h-full mt-[-55] flex justify-center items-center font-bold text-5xl lg:text-9xl bg-linear-to-r from-red-950 to-red-300 text-transparent bg-clip-text tracking-wide opacity-60 z-[-1]'>DORAY REKLAM </h2>
    </form>
</div>
  )
}

export default page
 