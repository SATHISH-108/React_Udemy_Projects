import React from 'react'
import Dashboard from './Dashboard'
import Error from './Error'
import Login from "./Login";
// import Search from './Search'
import {BrowserRouter , Routes, Route} from "react-router-dom";
import {Link} from "react-router-dom";

export default function Github() {
  return (
    <div>
<BrowserRouter>
<nav>
    <Link to="/">Dashboard</Link> &nbsp; &nbsp;
    <Link to="/Login">Login</Link>
</nav>
<Routes>
<Route path="/" element={<Dashboard/>}/>
<Route path="/login" element={<Login/>}/>
<Route path="*" element={<Error/>}/>
</Routes>
</BrowserRouter>
        
    </div>
  )
}
