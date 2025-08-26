import React, { useContext, useState } from "react";
import "./SignUp.css";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";

const SignUp = () => {
  const {setUser,setError} = useContext(AuthContext)
  const navigate = useNavigate()
  const [errors,setErrors] = useState()
  const [value, setValue] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const handleForm = (e) => {
    setValue({
      ...value,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    validate()
    try {
        const response = await fetch("http://localhost:4000/auth/signUp", {
          method: "POST",
          headers: {
            "Content-Type": "application/json", // sending JSON
          },
          body: JSON.stringify(value), // convert object → JSON
        });
    
        if (!response.ok) {
          validate(!response.ok)
          throw new Error("Signup failed");
        }
        const result = await response.json();
        console.log(result);
        console.log("Success:", result);
        if(result.token){
          localStorage.setItem("token", JSON.stringify(result.token));
          setUser(result);
          setError(null);
          navigate('/products')
        }
        setValue({
          firstName: "",
          lastName: "",
          email: "",
          password: "",
        })
    
    } catch (error) {
        console.error("Error:", error);
       
    
      }
  };
  const validate = (val) => {
    console.log(val);
    let tempErrors = {};
    if(val){
      tempErrors.email = "Email already registered"
      setErrors(tempErrors)
    }
    if (value.firstName.trim().length<5) {
      tempErrors.firstName = "First name should have at least 4 charaters";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value.email)) {
      tempErrors.email = "Invalid email address";
    }

    if (value.password.length < 6) {
      tempErrors.password = "Password must be at least 6 characters";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  }
  return (
    <div className="sign-container">
      <div className="sign-up-page">
        <p className="form-heading">Sign Up</p>
        <form className="signup-form" onSubmit={handleSubmit}>
          <label htmlFor="firstName">First Name</label>
          <input
            type="text"
            name="firstName"
            value={value.firstName}
            onChange={handleForm}
            placeholder="Enter Your First Name"
            id="firstName"
            required
          />
          {errors?.firstName && <p style={{color:'red'}}>{errors?.firstName}</p>}
          <label htmlFor="lastName">Last Name</label>
          <input
            type="text"
            name="lastName"
            value={value.lastName}
            onChange={handleForm}
            placeholder="Enter Your Last Name"
            id="lastName"
          />
          <label htmlFor="email">Email Address</label>
          <input
            type="text"
            name="email"
            value={value.email}
            onChange={handleForm}
            placeholder="Enter Your Email Address"
            id="email"
            required
          />
          {errors?.email && <p style={{color:'red'}}>{errors?.email}</p>}
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            value={value.password}
            onChange={handleForm}
            placeholder="Enter Your password"
            id="password"
            required
          />
          {errors?.password && <p style={{color:'red'}}>{errors.password}</p>}
          <button type="submit" className="submitBtn">
            Sign Up
          </button>
          <p style={{marginTop:'10px'}}>If you have account please <Link to="/login">Login</Link></p>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
