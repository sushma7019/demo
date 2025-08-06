import React from 'react'
import './Navbar.css';
import {Link, NavLink} from 'react-router-dom';
 function Navbar() {
  return (
    <>
    <div className='navbar'>
       <NavLink to="/" > <li className='child'>Home</li></NavLink>
       <NavLink to="/about"> <li className='child'>About</li ></NavLink>
       <NavLink to="/services"> <li className='child'>Services</li></NavLink>
       <NavLink to="/user"><li className='child'>User</li></NavLink>
      
    </div>
    </>
  )
}
export default Navbar;