import React from 'react'
import {Link} from "react-router-dom";
export default function Error() {
  return (
    <div>
        <h1>404</h1>
        <p>Sorry, the page you tried can not be formed</p>
        <Link to="/">Back To Home</Link>
    </div>
  )
}
