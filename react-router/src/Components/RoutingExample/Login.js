import React,{useState} from 'react'
import {useNavigate} from "react-router-dom";

export default function Login({setUser}) {
  const [name, setName]=useState("");
  const [gmail, setGmail]=useState("");
  const [list, setList]=useState([]);
  const navigate=useNavigate()
  // console.log(name, gmail);
  const submitHandler=(e)=>{
    e.preventDefault()
    setList([...list, {id: new Date().getTime().toString(), name, gmail}])
    if(!name || !gmail){
      setUser({name:name, gmail:gmail});
      navigate("/");
    }
  }
  return (
    <div>
        <h2>Login Form</h2>
        <hr/><hr/>
        <form onSubmit={submitHandler}>
          <div>
        <label htmlFor="name">Name</label>
        <input type="text" name="name" id="name" placeholder="Enter Name" onChange={(e)=>setName(e.target.value)}/>
        </div>
        <br/>
        <div>
        <label htmlFor="gmail">Gmail</label>
        <input type="gmail" name="gmail" id="gmail" placeholder="Enter Email" onChange={(e)=>setGmail(e.target.value)}/>
        </div>
        <br/>
        <input type="submit" value="Login"/>
        </form>
        </div>
  )
}
