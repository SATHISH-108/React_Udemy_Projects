import React from 'react'
import data from "./data";
import  moment from "moment";
console.log(data)
export default function DarkMode() {
  return (
    <div>
        <p>Overreacted</p>
        <button>Toggle</button>
        <hr/>
        {data.map((each)=>{
            const {id, length, snippet,date, title}=each;
            return (
                <div key={id}>
                    <p>{title}</p>
                    <p>{moment(date).format(' MMMM Do, YYYY')}</p>
                    <p>date {length} min read</p>
                    <p>{snippet}</p>
                    <hr/>
                    </div>
            )
        })}
    </div>
  )
}
