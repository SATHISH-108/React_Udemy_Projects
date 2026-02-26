import React,{useState} from 'react'
import logo from "./logo.png.jpg";
import "./Navbar.css";
import {FaBars , FaTwitter}from "react-icons/fa";
import {links, social} from "./NavbarData"
export default function Navbar() {
    const [showLinks, setShowLinks]=useState(false)
  return (
    <div className="navbar-container">
        <div>
        <div className="Navbar-header">
         <img src={logo} alt={logo} className="image"/>
         <button onClick={()=>setShowLinks(!showLinks)}><FaBars className="Navbar-dropdown"/></button>
         </div>
         {showLinks && (
         <ul className="Navbar-Anhor-Tags">
          
                 {links.map((link)=>{
                    const {id, text, url}=link;
                    return (
                        <div key={id}>
                            <p>{text}</p>
                        </div>
                    )
                })}
            
    </ul>
         )}
    </div>
        </div>
/* <h1>Slide Bar</h1>
    <ul className="Social-media-icons">
        {social.map((each)=>{
            const {id, icon, url}=each;
            return (
                <div key={id}>
                    <button>{icon}</button>
                </div>
            )
        })}
    </ul> */

  )
}
