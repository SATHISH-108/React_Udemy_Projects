// import React from "react";
// import Chat from "./Components/UseContextEx/Chat";
// function App() {
//   return (
//     <div>
//       <Chat/>
//     </div>
//   );
// }
// export default App;

import React from 'react'
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Home from "./Components/Cocktails/Home";
import About from "./Components/Cocktails/About";
import SingleCocktail from './Components/Cocktails/SingleCocktail';
import PageNotFound from './Components/Cocktails/PageNotFound';
// import Navbar from './Components/Cocktails/Navbar';
import {Link} from "react-router-dom";
export default function App() {
  return (
    <div>
      <Router>
        <nav>
          <h1>TheCocktailDB</h1>
          <Link to="/">Home</Link>
          &nbsp;&nbsp;
          <Link to="/about">About</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/cocktail/:id" element={<SingleCocktail/>}/>
          <Route path="*" element={<PageNotFound/>}/>
        </Routes>
      </Router>
    </div>
  )
}

// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { Link } from "react-router-dom";
// import Home from "./Components/Cocktails1/Home";
// import About from "./Components/Cocktails1/About";
// import PageNotFound from "./Components/Cocktails1/PageNotFound";
// export default function App() {
//   return (
//     <div>
//       <Router>
//         <nav>
//           <Link to="/">Home</Link>&nbsp;&nbsp;
//           <Link to="/about">About</Link>
//         </nav>
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="*" element={<PageNotFound />} />
//         </Routes>
//       </Router>
//     </div>
//   );
// }
