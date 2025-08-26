import React from 'react'
import { Link } from "react-router-dom";

export const PageNotFound = () => {
  return (
    <div style={{ textAlign: "center", marginTop: "200px" }}>
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>Oops! The page you are looking for does not exist.</p>
      <Link to="/login">Go to Login</Link>
    </div>
  )
}
