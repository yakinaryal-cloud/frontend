import React from 'react'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router-dom'

const Letout = () => {
  return (
    <div>
      {/* <Navbar/> */}
      <Outlet/>
    </div>
  )
}

export default Letout
