import React from 'react'
import {Link} from "react-router-dom";

export default function PageNotFound() {
  return (
    <div>
        <h2>404</h2>
        <p>Page Not Found</p>
        <Link to="/"><button>Back Home</button></Link>
        </div>
  )
}
