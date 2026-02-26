import React, { useState } from 'react'
import { FaHome , FaAlignLeft, FaUserCircle, FaCaretDown} from "react-icons/fa";
import {useSelector, useDispatch} from 'react-redux';
import styled from "styled-components"
import { logoutUser, toggleSidebar } from '../Features/user/userSlice';
const Wrapper = styled.aside`
display:flex;
justify-content:space-evenly;
align-items:center;
`
export default function Navbar() {
    const [showLogout, setShowLogout]=useState(false);
    const {isLoading, user}=useSelector((store)=>store.user)
    const dispatch=useDispatch()
    // console.log(isLoading, user);
    const toggle=()=>{
        dispatch(toggleSidebar())
    }
  return (
    <Wrapper>
        <button onClick={toggle}><FaAlignLeft/></button>
        <p>Dashboard <FaHome/></p>
        <div>
            
        <button onClick={()=>setShowLogout(!showLogout)}>
            <FaUserCircle/>{user?.name}<FaCaretDown/></button>
        <div>
            {showLogout ? <button onClick={()=>dispatch(logoutUser())}>logout</button>
            :"" }
            </div>
            
    </div>
    </Wrapper>
  )
}
