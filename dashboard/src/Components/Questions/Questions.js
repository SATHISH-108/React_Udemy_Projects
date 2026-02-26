import React,{useState} from 'react'
import { AiOutlinePlus,AiOutlineMinus } from "react-icons/ai";
import data from "./data";

export default function Questions() {
    const [showing, setShowing]=useState(false);
    console.log(data)
  return (
    <center>
        <h1>Questions And Answers About Login</h1>
        <hr/><hr/><hr/>
        {data.map((person)=>{
            const {id, title, info}=person;
            return(
                <div key={id}>
                    <h3>{title}</h3> 
                    <button onClick={()=>setShowing(!showing)}>{showing ? <AiOutlineMinus/> : <AiOutlinePlus/>}</button>
                    {showing && <p>{info}</p>}
                    <hr/>
                </div>
            )
        })}
    </center>
  )
}
