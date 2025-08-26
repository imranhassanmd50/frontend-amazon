import axios from "axios";
import React, { createContext, useState } from "react";
export const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState()
    const [error, setError] = useState('')


    const login = async (email, password) => {
        try {
            const res = await axios.post("http://localhost:4000/auth/login", { email, password });
            localStorage.setItem("token", res.data.token);
            console.log(res.data.email === email);
            if(res.data.email === email){
                setError(null)
                setUser(res.data); 
                return true;
            }
            console.log(res.data);
        } catch (error) {
            console.log(error);
            setError('Please Enter Valid Credentials')
            localStorage.removeItem("token")
            return false;
        }


      }

  return <AuthContext.Provider value={{login, user,error,setUser,setError}}>
    { children }
    </AuthContext.Provider>;
};

