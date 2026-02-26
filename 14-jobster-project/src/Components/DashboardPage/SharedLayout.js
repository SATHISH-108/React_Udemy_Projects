import React from 'react'
import BigSidebar from "./BigSidebar"
import Navbar from './Navbar'
import SmallSidebar from './SmallSidebar'
export default function SharedLayout() {
  return (
    <div>
        <SmallSidebar/>
        <BigSidebar/>
        <div>
            <Navbar/>
        </div>
        </div>
  )
}
