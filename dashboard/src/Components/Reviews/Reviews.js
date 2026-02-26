import React ,{useState}from 'react'
import data from "./data";
import { FaLessThan, FaGreaterThan } from "react-icons/fa";
export default function Reviews() {
    const [people, setPeople]=useState(data);
    const [index, setIndex]=useState(0);
    const {id, text, image}=people[index]
    const randomNumber=Math.floor((Math.random()*people.length));
    console.log(randomNumber)
  return (
    <div>
        <h1>Our Reviews</h1>
        <div key={id}>
        <img src={image}/>
        <p>{text}</p>
        <FaLessThan onClick={()=>{
            console.log("lessthan2")
                console.log("lessthan")
                setIndex(index-1)
            
            }}/>
        <FaGreaterThan onClick={()=>{
            if(index < people.length-1){
                console.log("Greater than");
                setIndex(index+1)
            }
           
        }
            }/> 
        <button onClick={()=>setIndex(randomNumber)}>Suprise Me</button>
        </div>

        <hr/>
    </div>
  )
}
