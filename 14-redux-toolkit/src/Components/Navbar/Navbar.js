import React from 'react'
import { useSelector } from 'react-redux'
import { store } from '../store'
import "../Styling/style.css"
import { AiOutlineShoppingCart } from "react-icons/ai";
export default function Navbar() {
    const {amount}=useSelector((state)=>state.cart)
    // useSelector((state)=>console.log(state))
   
  return (

        <div className="navbar-container">
            <h2 className="heading">Redux-Toolkit</h2>
            <div>
            <AiOutlineShoppingCart className="cart-icon"/>
            <p className="cart-icon-para">{amount}</p> 
            </div>
        </div>
        
       
  )
}
