import React from 'react'
import { Link } from 'react-router-dom'
export default function PageNotFound() {
  return (
    <center>
        <h4>Ooops! It's A Dead End</h4>
        <Link to="/"><button>BACK HOME</button></Link>
        </center>
  )
}
