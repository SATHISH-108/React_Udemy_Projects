// import React from 'react'
// import {BrowserRouter, Routes, Route} from "react-router-dom";
// import Home from "./Components/RoutingExample/Home";
// import Dashboard from "./Components/RoutingExample/Dashboard";
// import About from "./Components/RoutingExample/About";
// import Navbar from "./Components/RoutingExample/Navbar";
// export default function App() {
//   return (
//     <cent>
//       <BrowserRouter>
//       <Navbar/>
//       <Routes>
//         <Route path="/" element={<Home/>}/>
//         <Route path="/dashboard" element={<Dashboard/>}/>
//         <Route path="/about" element={<About/>}/>
//         <Route/>
//       </Routes>
//       </BrowserRouter>
//     </cent>
//   )
// }






//Udemy
// import React,{useState} from 'react'
// import {BrowserRouter, Routes, Route} from "react-router-dom";
// import Navbar from "./Components/RoutingExample/Navbar";
// import Home from "./Components/RoutingExample/Home";
// import About from "./Components/RoutingExample/About";
// import Products from "./Components/RoutingExample/Products";
// import PageNotFound from './Components/RoutingExample/PageNotFound';
// import SingleProduct from './Components/RoutingExample/SingleProduct';
// import Login from "./Components/RoutingExample/Login";
// import Dashboard from './Components/RoutingExample/Dashboard';
// import ProtectedRoute from './Components/RoutingExample/ProtectedRoute';

// export default function App() {
//   const [user, setUser]=useState(null);
//   return (
//     <center>
//       <BrowserRouter>
//       <Navbar/>
//       <Routes>
//         <Route path="/" element={<Home/>}/>
//         <Route path="/about" element={<About/>}/>
//         <Route path="/products" element={<Products/>}/>
//         <Route path="/products/:productId" element={<SingleProduct/>}/>
//         <Route path="/login" element={<Login setUser={setUser}/>}/>
//         <Route path="/dashboard" element={<ProtectedRoute user={user}>
//         <Dashboard user={user}/></ProtectedRoute>}/>

//         <Route path="*" element={<PageNotFound/>}/>
//       </Routes>
//       <footer>Our Footer</footer>
//       </BrowserRouter>
//     </center>
//   )
// }





//MyCode for Routing

import React,{useState} from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
// import data from "./Components/RoutingExample/data";
import Home from "./Components/RoutesEx/Home";
import Products from "./Components/RoutesEx/Products";
import About from "./Components/RoutesEx/About";
import SingleProduct from "./Components/RoutesEx/SingleProduct";
import PageNotFound from './Components/RoutesEx/PageNotFound';
import Dashboard from "./Components/RoutesEx/Dashboard";
import ProtectedRoute from "./Components/RoutesEx/ProtectedRoute";
import Login from './Components/RoutesEx/Login';
export default function App() {
  const [user, setUser]=useState(null);
  console.log(user);
  return (
    <div>
    
      <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>&nbsp; &nbsp;
        <Link to="/about">About</Link>&nbsp;&nbsp;
        <Link to="/products">Products</Link>&nbsp; &nbsp;
        <Link to="/login">Login</Link>&nbsp; &nbsp;
        <Link to="/dashboard">Dashboard</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<ProtectedRoute user={user}><About user={user}></About></ProtectedRoute>}/>
        <Route path="/products" element={<ProtectedRoute user={user}><Products user={user}/></ProtectedRoute>}/>
        <Route path="/login" element={<Login setUser={setUser}/>}/>
        <Route path="/products/:productId" element={<SingleProduct/>}/>
        <Route path="/dashboard" element={<ProtectedRoute user={user}><Dashboard user={user}/></ProtectedRoute>}/>
        <Route path="*" element={<PageNotFound/>}/>
      </Routes>
      </BrowserRouter>
      </div>
  )
}
