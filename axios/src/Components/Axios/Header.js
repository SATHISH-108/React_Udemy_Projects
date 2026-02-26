//axios.get(url, {headers})

import React, {useState} from 'react'
import axios from "axios";
export default function Header() {
    const [joke, setJoke]=useState("random Dad Joke")
    const url="https://icanhazdadjoke.com/";
    const fetchDadJoke=async ()=>{
        try{
            const {data}=await axios.get(url, {
                headers:{
                    accept:"application/json"
                }
            });
            setJoke(data.joke)
        }
        catch(error){
            console.log(error.response)
        }
    }
  return (
    <div>
        <h2>Header Page</h2>
        <button onClick={fetchDadJoke}>Random Joke</button>
        <hr/><hr/>
        <p>{joke}</p>
        </div>
  )
}
