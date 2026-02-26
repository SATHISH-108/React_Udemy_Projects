import React from 'react'
import "./index.css";
import loginImage from "../Images/loginImage.jpg";
export default function Login() {
  return (
    <div>
      <img src={loginImage}  className="login-image"/>
      <h4>Login</h4>
    </div>
  )
}
