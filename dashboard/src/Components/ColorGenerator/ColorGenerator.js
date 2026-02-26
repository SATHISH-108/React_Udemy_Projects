import React ,{useState}from 'react'

export default function ColorGenerator() {
const [list , setList]=useState([])
const [error, setError]=useState();
const [color, setColor]=useState();

    const submitHandler=(e)=>{
        e.preventDefault()
        console.log(color);
    }
  return (
    <div>
        <h3>Color Generator</h3>
        <form onSubmit={submitHandler}>
        <input type="text" placeholder="Enter Color Hex Code" 
        id="color" name="color" 
        onChange={(e)=>setColor(e.target.value)} />&nbsp; &nbsp;
        <input type="submit" value="Submit"/>
        </form>
    </div>
  )
}
