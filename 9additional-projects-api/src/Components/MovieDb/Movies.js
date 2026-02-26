import React from 'react'
import { useGlobalContext } from './Context'
const url ='https://upload.wikimedia.org/wikipedia/commons/f/fc/No_picture_available.png'

export default function Movies() {
    const data=useGlobalContext();
    // console.log(data);
  return (
    <div>Movies Component</div>
  )
}
