import React,{useState} from 'react'
import { FaLessThan ,FaGreaterThan} from "react-icons/fa";
import people from "./data";
export default function Sliders() {
  const [data, setData]=useState(people);
  const [index, setIndex]=useState(2);
  const {id, image, name, quote}=data[index]
    return (
    <div>
        <h3>/ Reviews</h3>
        <hr/>
        <button onClick={()=>setIndex(index-1)}><FaLessThan/></button>
         <img src={image} alt={name}/>
         <button onClick={()=>setIndex(index+1)}><FaGreaterThan/></button>
        <p>{name}</p>
        <p>{quote}</p>
        </div>
  )
}
