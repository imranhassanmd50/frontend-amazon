import React, { useContext, useState } from 'react'
import './Login.css'
import { FaUser, FaLock } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from './AuthContext';

export const Login = () => {
  const {login,error} = useContext(AuthContext);
  const navigate = useNavigate()
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')

  const handleSubmit = async(e) => {
    e.preventDefault()
    try {
     const success =  await login(email, password);
     if(success){

       navigate("/products");
     }
    } catch (err) {
      alert("Invalid credentials");
    }
     
  }
  return (
    <div className="login-container">
    <div className="login-box">
      <h2>Login</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="input-group">
        <FaUser className="icon" />
          <input type="text" name='email' value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your Email" required />
        </div>

        <div className="input-group">
        <FaLock className="icon" />
          <input type="password"  name='password' value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your Password" required />
        </div>

        <div className="forgot">
          <a href="#">Forgot password?</a>
        </div>

        <button type="submit" className="login-btn">LOGIN</button>
      </form><br />
      <span>Don't have account? Please</span> <Link to="/">Sign Up</Link>
    </div>
  </div>
  )
}

