//const response= await axios.post(url, {data})



import axios from 'axios';
import React, { useState } from 'react'

export default function PostMethod() {
    const [name, setName]=useState("");
    const [email, setEmail]=useState("");

    const url="https://course-api.com/axios-tutorial-post";
    const submitHandler=async(e)=>{
        e.preventDefault()
        console.log(name, email);
        try{
            const response=await axios.post(url, {name, email})
            console.log(response.data.user.name);
        }
        catch(error){
            console.log(error.response)
        }
    }
  return (
    <div>
        <h2>PostMethod</h2>
        <hr/><hr/>
        <form onSubmit={submitHandler}>
            <div>
            <label htmlFor="name">NAME</label> &nbsp;
            <input type="text" id="name" name="name" onChange={(e)=>setName(e.target.value)}/>
            </div>
            <div>
                <label htmlFor="email">Email Id</label> &nbsp;
                <input type="email" id="email" name="email" onChange={(e)=>setEmail(e.target.value)}/>
            </div>
            <input type="submit" value="Login"/>
        </form>
        </div>
  )
}
