import React, { useContext } from 'react'
import { NavBar } from './NavBar'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import SignUp from './SignUp'
import {Login} from './Login'
import { Products } from './Products'
import './App.css'
import { Cart } from './Cart'
import { PageNotFound } from './PageNotFound'
import { AuthContext } from './AuthContext'

export const Pages = () => {
    const location = useLocation();
    const hideNavbarRoutes = ["/login", "/"];
    const shouldShowNavbar = !hideNavbarRoutes.includes(location.pathname)
    function PrivateRoute({ children }) {
      const { user } = useContext(AuthContext);
      console.log(user);
      return user ? children : <Navigate to="/login" />;
    }
  return (
         <>
         <div className="App">
      {shouldShowNavbar && <NavBar />}
      <Routes>
        <Route path='/' element={<SignUp />}/>
        <Route path='/login' element={<Login />}/>
        <Route 
        path='/products'
        element={
          <PrivateRoute>
          <Products />
          </PrivateRoute>
        }
        />
        <Route 
        path='/cart'
        element={
          <PrivateRoute>
          <Cart />
          </PrivateRoute>
        }
        />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
      </div>
      </>
  )
}

