import React from 'react'
import logo from "../images/logo.jpg";
export default function Header() {
  return (
         <div className="landing-page-logo-container">
        <img src={logo} alt="logo" className="j-logo"/>
        <div>
        <h4>Jobster</h4>
        </div>
    </div>
)
}
