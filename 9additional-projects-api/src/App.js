// import React , {useEffect, useState}from 'react'
// import useFetch from './Components/Pagination/useFetch';
// import Follower from './Components/Pagination/Follower';
// export default function App() {
//   const {loading,data }=useFetch()
//   const [page, setPage]=useState(0);
//   const [followers, setFollowers]=useState([])
//   console.log(followers)
//   useEffect(()=>{
//     if(loading)
//        return setFollowers(data[page])
    
//   }, [loading])
//   return (
//     <center>
//       <h4>{loading ? "Loading..." : "Pagination"}</h4>
//        <ul className="unordered-list">     
//            {followers.map((item)=>(
//             <Follower key={item.id} item={item}/>
//         ))}
//         </ul>
//     </center>
//   )
// }




//MovieDb

// import React from 'react'
// import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
// import { Link } from 'react-router-dom';
// import Home from "./Components/MovieDb/Home";
// import SinglePage from './Components/MovieDb/SinglePage';
// export default function App() {
//   <nav>
//     <Link to="/">Home</Link>
    
//   </nav>
//   return (
//     <center>
//       <Router>
//         <nav>
//           <Link to="/">Home</Link>
//         </nav>
//         <Routes>
//           <Route path="/" element={<Home/>}/>
//           <Route path="/movies/:id" element={<SinglePage/>}/>
//         </Routes>
//       </Router>
//     </center>
//   )
// }



 import React from 'react'
// import Quiz from './Components/Quiz/Quiz'
import Github from "./Components/GithubSearch/Github";
export default function App() {
  return (
    <center>
      {/* <Quiz/> */}
      <Github/>
    </center>
  )
}
