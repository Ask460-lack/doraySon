import React from 'react'
import p1 from "./Img1.jpeg"
import p2 from "./Img2.jpeg"
import p3 from "./Img3.jpeg"
import p4 from "./Img4.jpeg"
import p5 from "./Img5.jpeg"
import p6 from "./Img6.jpeg"
import p7 from "./Img7.jpeg"
import p8 from "./Img8.jpeg"
import Image from 'next/image'

function Photos() {
  return (
    <div className='w-screen flex justify-center items-center bg-linear-to-b from-amber-50 to-red-900 mt-20 lg:mt-20'>
        <div class="grid grid-flow-col grid-rows-8 gap-8 w-10/12 py-20 lg:justify-center mx-auto justify-center md:grid-rows-2 lg:grid-rows-2 ">
            <div className='w-70 h-60 bg-amber-800 rounded-4xl hover:scale-105 hover:shadow-amber-100 duration-300'>
              <Image src={p1} className='w-full h-full rounded-4xl ring-3 ring-white'/></div>
            <div className='w-70 h-60 bg-amber-800 rounded-4xl hover:scale-105 hover:shadow-amber-100 duration-300'>
              <Image src={p2} className='w-full h-full rounded-4xl ring-3 ring-white'/>
            </div>
            <div className='w-70 h-60 bg-amber-800 rounded-4xl hover:scale-105 hover:shadow-amber-100 duration-300'>
              <Image src={p3} className='w-full h-full rounded-4xl ring-3 ring-white'/>
            </div>
            <div className='w-70 h-60 bg-amber-800 rounded-4xl hover:scale-105 hover:shadow-amber-100 duration-300'>
              <Image src={p4} className='w-full h-full rounded-4xl ring-3 ring-white'/>
            </div>
            <div className='w-70  h-60 bg-amber-800 rounded-4xl hover:scale-105 hover:shadow-amber-100 duration-300'>
              <Image src={p5} className='w-full h-full rounded-4xl ring-3 ring-white'/>
            </div>
            <div className='w-70  h-60 bg-amber-800 rounded-4xl hover:scale-105 hover:shadow-amber-100 duration-300'>
              <Image src={p6} className='w-full h-full rounded-4xl ring-3 ring-white'/>
            </div>
            <div className='w-70 h-60 bg-amber-800 rounded-4xl hover:scale-105 hover:shadow-amber-100 duration-300'>
              <Image src={p7} className='w-full h-full rounded-4xl ring-3 ring-white'/>
            </div>
            <div className='w-70 h-60 bg-amber-800 rounded-4xl hover:scale-105 hover:shadow-amber-100 duration-300'>
              <Image src={p8} className='w-full h-full rounded-4xl ring-3 ring-white'/>
            </div>
        </div>
    </div>
  )
}

export default Photos