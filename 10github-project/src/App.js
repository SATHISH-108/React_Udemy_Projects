// import React from 'react'
// import Dashboard from './Component/GithubProject/Dashboard'
// // import Error from './Error'
// import Login from "./Component/GithubProject/Login";
// // import Search from './Search'
// import {BrowserRouter , Routes, Route} from "react-router-dom";
// import {Link} from "react-router-dom";

// export default function Github() {
//   return (
//     <div>
// <BrowserRouter>
// <nav>
//     <Link to="/dashboard">Dashboard</Link>
//     <Link to="/Login">Login</Link>
// </nav>
// <Routes>
// <Route path="/dashboard" element={<Dashboard/>}/>
// <Route path="login" element={<Login/>}/>
// </Routes>
// </BrowserRouter>
        
//     </div>
//   )
// }


import React from 'react'
import Github from './Component/GithubProject/Github'
import Info from "./Component/GithubProject/Info";
import Card from "./Component/GithubProject/Card";
import Followers from './Component/GithubProject/Followers';
import Repo from "./Component/GithubProject/Repo"
export default function App() {
  return (
    <div className="app-container">
      <center>
      {/* <Github/> */}
      <Info/>
      <Card/>
      <Followers/>
      <Repo/>
      </center>
    </div>
  )
}
