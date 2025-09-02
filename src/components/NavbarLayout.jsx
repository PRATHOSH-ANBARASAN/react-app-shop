import React from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'

const NavbarLayout = () => {
  return (
    <div>
        <Navbar/>
        <div className='container mt-5'>
            <Outlet/>
        </div>
    </div>
  )
}

export default NavbarLayout