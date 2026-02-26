import React ,{useState}from 'react'
import {data} from "./data"
import ListItem from "./ListItem"
export default function BirthdayRemainder() {
  const [people, setPeople]=useState(data);
    return (
      <div className="birthday-container">
        <h3>{people.length} birthdays Today</h3>
        {people.map((person)=>{
          const {id, name, age, image}=person;
          return(
            <div key={id}> 
            <img src={image} alt={name}/>
            <h1>{name}</h1>
            <p>{age}</p>
            </div>
          )
        })}


{/* (or) */}


{/* 
<ul>
  {people.map((person)=>
   <ListItem key={person.id} person={person} />
  )}
</ul> */}

        <button onClick={()=>setPeople([])}>Clear All</button>
      </div>
    )
}
