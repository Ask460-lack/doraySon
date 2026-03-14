import React from 'react'
import Photos from './components/Photos'
import Doray from './components/Doray'
import Hakkimizda from './components/Hakkımızda'
import Ulasim from './components/Ulasim'
import Ara from './components/Ara'



function page() {
  return (
    <div> 
      <Photos/>
      <Doray/>
      <Hakkimizda/>
      <Ara/>
      <Ulasim/>
    </div>
  )
}

export default page
