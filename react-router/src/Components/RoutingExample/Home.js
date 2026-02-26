import React from 'react'
import {Link, Outlet} from "react-router-dom";
export default function Home() {
  return (
    <div>
      <h2>This is Home Page</h2>
      <Link to="/products"><button>Go To Products</button></Link>
      <Outlet/>
      </div>
  )
}
