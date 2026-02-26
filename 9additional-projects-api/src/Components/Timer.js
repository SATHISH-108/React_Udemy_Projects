import React , {useEffect, useState}from 'react'

export default function Timer() {
    const [timer, setTimer]=useState(0);
    const [startTimer, setStartTimer]=useState(false);
    const resume=()=>{
        console.log("click")

    }
    useEffect(()=>{
        let intervalId=null
        if(startTimer){
             intervalId =setInterval(()=>{
                setTimer(prev=>prev+1);
            },1000)
        }
        else{
            // clearInterval()
        }
    })
  return (
    <div>
        <h4>Timer</h4>
        <p>{timer}</p>
        <button onClick={()=>setStartTimer(true)}>Start</button> &nbsp; &nbsp;
        <button onClick={()=>setStartTimer(false)}>Resume/ Pause</button>&nbsp; &nbsp;
        <button onClick={()=>setTimer(0)}>Reset</button>
        </div>
  )
}
