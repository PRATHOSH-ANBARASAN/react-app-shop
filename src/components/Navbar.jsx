import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../Auth/AuthContext'

const Navbar = () => {
    const navigate = useNavigate()
    const[toggleMenu,setTogglemenu] =useState(false)
    const{ isLogged } = useAuth()

    const authdata=JSON.parse(localStorage.getItem('authdata') || '[]')
    const username = authdata.length > 0 ? authdata[0]?.name :'';
  return (
    <div>
        <div className='bg-dark text-white sticky-top py-1'>
            <div className='navbar d-flex justify-content-between px-4 align-items-center'>
                <div className='navbar-brand text-white fw-semibold'>
                    FlexTech
                </div>
                {/* desktop navbar */}
                <ul className='d-none d-md-flex mb-0 justify-content-between  align-items-center gap-5 list-unstyled text-white' id='navbar'>
                    <li><NavLink to="/" >Home</NavLink></li>
                    <li><NavLink to="/favorites" ><i className="bi bi-heart-fill me-2"></i>Favorite</NavLink></li>
                    <li><NavLink to="/mycarts" ><i className="bi bi-cart4 me-2"></i>MyCarts</NavLink></li>
                    {isLogged ?(
                    <li>
                        <div >
                            <i className='bi bi-person-lines-fill me-2'></i>{username}
                        </div>
                    </li>
                    ):(
                    <div className='d-flex justify-content-around gap-4 '>
                        <li><NavLink to="/login"><button className='btn btn-light fw-semibold '>Login</button></NavLink></li>
                        <li><NavLink to="/register"><button className='btn btn-outline-light fw-semibold'>Register</button></NavLink></li>
                    </div>
                    )}
                    
                </ul>
                {/* mobile toggle button */}
                
                <button className='d-md-none btn text-white fs-2' onClick={()=>setTogglemenu(!toggleMenu)}>
                    <i className='bi bi-list'/>
                </button>  
            </div>
            {/* mobile navbar */}
            {toggleMenu && (
                <div className=' d-flex flex-column justify-content-between align-items-center py-3 d-md-none mobile-nav-bg' >
                    <ul className=' d-flex flex-column justify-content-around align-items-center gap-3 list-unstyled text-white ' id='navbar'>
                        <li ><NavLink to="/" >Home</NavLink></li>
                        <li ><NavLink to="/favorites" ><i className="bi bi-heart-fill me-2"></i>Favorite</NavLink></li>
                        <li ><NavLink to="/mycarts" ><i className="bi bi-cart4 me-2"></i>MyCarts</NavLink></li>
                        {isLogged ?(
                        <li>
                            <div  className='mt-3 '>
                                <i className='bi bi-person-lines-fill me-2 '></i>{username}
                            </div>
                        </li>
                        ):(
                        <div className='d-flex justify-content-around gap-4 mt-4'>
                            <li><NavLink to="/login"><button className='btn btn-light fw-semibold '>Login</button></NavLink></li>
                            <li><NavLink to="/register"><button className='btn btn-outline-light fw-semibold'>Register</button></NavLink></li>
                        </div>
                        )}
                    </ul>
                </div>
            )}
        </div>
    </div>
  )
}

export default Navbar