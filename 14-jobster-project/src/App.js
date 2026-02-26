// import LandingPage from './Components/Pages/LandingPage/LandingPage';
// // import styled from "styled-components";

// // const Button=styled.button`
// // background:red;
// // color:white;
// // font-size:15px;
// // border:0px;
// // `;
// // const SecondButton=styled.button`
// // background:yellow;
// // color:black;
// // font-size:15px;
// // border:0px;
// // `
// function App() {
//   return (
//     <div className="App">
//       {/* <Button>Click Me</Button>
//       <SecondButton>Click Me</SecondButton> */}
//       <LandingPage/>
//     </div>
//   );
// }

// export default App;









import React from 'react'
import {BrowserRouter, Routes, Route} from "react-router-dom";
import { Link } from 'react-router-dom'; 
// import "react-toastify/dist/ReactToastify.css";
// import { ToastContainer } from 'react-toastify';
import RegisterPage from './Components/RegisterPage/RegisterPage';
import LandingPage from './Components/LandingPage/LandingPage';
import DashboardPage from './Components/DashboardPage/DashboardPage';
import ErrorPage from './Components/ErrorPage/ErrorPage';
import { Alljob, Addjob, Profile, SharedLayout, stats } from './Components/DashboardPage';
import ProtectedRoute from './Components/DashboardPage/ProtectedRoute';
export default function App() {

  return (
    
   <BrowserRouter>
   {/* <Addjob/> */}
   <nav>
   <Link to="/">Dashboard</Link> &nbsp; &nbsp;
    <Link to="/register">Register</Link> &nbsp; &nbsp;
    <Link to="/landing">Landing</Link>&nbsp; &nbsp;
   </nav>
   <Routes>
   {/* <Route path="/" element={<DashboardPage/>}/> */}
   <Route path="/" element={<ProtectedRoute>
    <SharedLayout/>
    </ProtectedRoute>}>
    <Route path="/all-job" element={<Alljob/>}/>
    <Route path='/profile' element={<Profile/>}/>
    <Route path="/add-job" element={<Addjob/>}/>
   </Route>
    <Route path="/register" element={<RegisterPage/>}/>
    <Route path="/landing" element={<LandingPage/>}/>
    <Route path="*" element={<ErrorPage/>}/>
   </Routes>
   {/* <ToastContainer/> */}
   </BrowserRouter>
  )
}

