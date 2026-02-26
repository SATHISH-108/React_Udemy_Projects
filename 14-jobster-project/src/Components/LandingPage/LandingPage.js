import React from 'react'
import main from "../images/main.webp"
import { Link } from 'react-router-dom';
import "./index.css";
import Header from '../Header/Header';
export default function LandingPage() {
  return (
    <div className="landing-page-container">
       <Header/>
        <div className="landing-page-info-container">
            <div className="landing-page-info">
       <h1>Job <span>Tracking</span> App</h1>
       <p>
       Four dollar toast heirloom af sartorial. Food truck raclette tbh unicorn messenger bag fixie aesthetic iceland air plant hella live-edge. Scenester stumptown small batch drinking vinegar farm-to-table hoodie bicycle rights cliche live-edge ramps disrupt celiac ascot XOXO mukbang.
       </p>
       <Link to="/register"><button>Login/Register</button></Link>
       </div>
       <img src={main} alt="main" className="main-image"/>
       </div>
    </div>
  )
}
