
import React ,{useState}from 'react'
import data from "./data";
console.log(data.slice(0, 2));
export default function LoremIpsum() {
  const [count, setCount]=useState(0);
  const [text, setText]=useState([]);
  const submitHandler=(e)=>{
    e.preventDefault()
    let amount=parseInt(count);
    if(amount<=1){
      amount=1
    }
    if(amount>8){
      amount=8
    }
    setText(data.slice(0, amount));
   
  }
  return (
    <center>
      <h3>TIRED OF BORING LOREM IPSUM ?</h3>
      <form onSubmit={submitHandler}>
        <label htmlFor='amount'>Paragraphs: </label>&nbsp;
        <input type="number" id="amount" name="amount" 
        placeholder="Enter Number" onChange={(e)=>setCount(e.target.value)}/>
        &nbsp; &nbsp;
        <button type="submit">GENERATE</button>
      </form>
      {text.map((item, index)=>{
        return <p key={index}>{item}</p>
      })}
      </center>
  )
}




