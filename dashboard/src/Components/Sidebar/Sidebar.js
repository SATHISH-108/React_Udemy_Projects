import React from 'react'
// import {FaBars} from "react-icons/fa";
import logo from "../Navbar/logo.png.jpg";

import Modal from "./Modal";
import Home from "./Home";
import {social, links} from "./data";
import { FaTimes } from 'react-icons/fa';
export default function Sidebar() {
  return (
    <>
    <div className="sidebar-header">
<img src={logo} alt="logo" className="logo"/>
        <button className="button"><FaTimes/></button>
    </div> 
    <ul className="uo-list">
        {links.map((link)=>{
            const {id, url, text, icon}=link;
            return (
                <li key={id} className="list-item">
                    <a href={url}>{icon} {text}</a>
                </li>
            )
        })}
    </ul>
    <ul className="social-buttons-container">
        {social.map((link)=>{
            const {id, url, icon}=link;
            return (
                <li key={id}>
                    <a href={url}>{icon}</a>
                </li>
            )
            })
        }
    </ul>
    <Home/>
        <Modal/>
    </>
  )
}
  