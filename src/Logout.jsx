import React from 'react'
import './Logout.css'
import { TbLogout } from "react-icons/tb";

const Logout = () => {
  return (
    <div className='logout-container'>
        <TbLogout />
        <p>Logout</p>
    </div>
  )
}

export default Logout