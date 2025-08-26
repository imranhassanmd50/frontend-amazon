import React, { useContext, useEffect, useState } from 'react'
import amazon from './amazon.png'
import search from './search-icon.png'
import cart from './cart-icon.png'
import './navBar.css'
import { CartContext } from './cartContext'
import { productsData } from './productsData'
import { useDispatch, useSelector } from 'react-redux'
import { cartClicked, searchedData } from './action'
import { useNavigate } from 'react-router-dom'
import { FaUserCircle } from "react-icons/fa"
import { TbLogout } from "react-icons/tb";
import { AuthContext } from './AuthContext'

export function NavBar() {
  const cartVal = useSelector(state=>state.cart)
  const {user,setUser} = useContext(AuthContext)
  const dispatch = useDispatch()
  console.log(user?.firstName);
  // const {cartVal,setFilteredData,setIsDataAvailable} = useContext(CartContext)
  const [searchVal, setSearchVal] = useState('');
  const [data, setData] = useState(productsData);
  const [isLogout, setIsLogout] = useState(false)
  const navigate = useNavigate()
  const isCartClicked  = useSelector(state=>state.isCartClicked.isCartClicked)
  const handleSearch = () => {
    
    const filteredData = data.filter((item) => item.name.trim().toLowerCase().includes(searchVal.trim().toLowerCase()))
    dispatch(searchedData(filteredData));
    // setFilteredData(filteredData)
    if(filteredData.length === 0){
      // setIsDataAvailable(false)
    }
    
  }

  const handleLogo = () => {
    navigate("/products");
    console.log('clicked');
    if(isCartClicked){
      dispatch(cartClicked())
    }
    dispatch(searchedData(productsData));
  }

  const handleCart = () => {
    navigate("/cart");

   
    if(cartVal.length>0){

      dispatch(cartClicked(productsData))
    }
  }
  useEffect(() => {
    handleSearch()
  }, [searchVal])

  const handleLogout = () => {
    setIsLogout(!isLogout)
  }
  const handleExit = () =>{
    localStorage.removeItem("token");
    setUser(null);
    navigate('/login')
  }
  return (
    <div className='headContainer'>
      <div className="logo">
        <img src={amazon} alt="logo" onClick={() => handleLogo()}/>
      </div>
      <div className="input">
        <input type="text" id='inputBox' placeholder='Search Amazon.in' value={searchVal} onChange={(e) => setSearchVal(e.target.value)}/>
        <button className='search' type='submit' onClick={() => handleSearch()}>
          <img src={search} alt="search" />
        </button>
      </div>
      <div className="returns">
        <p>Return</p>
        <span>&<strong>Orders</strong></span>
      </div>
      <div className="cart">
        <div className="cartDiv">
        <span className='cartSpan'>{cartVal.length}</span>
        <img src={cart} alt="cart" onClick={() => handleCart()}/>
        </div>
        <label htmlFor="">Cart</label>
      </div>
      <div className="user-profile">
      <FaUserCircle className='user-icon' onClick={handleLogout}/>
      <p>{user?.firstName}</p>
      </div>
      {
        isLogout && (
          <div>
            <span className='logout-container' onClick={handleExit}>
            <TbLogout className='logout-icon' />
          <p>Logout</p>
          </span>
          
      </div>
        )
      }
    </div>
  )
}

