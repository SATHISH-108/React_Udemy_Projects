import React from 'react'

export default function ListItem({person}) {
    const {name, age, image}=person;
  return (
    <li>
      <img src={image} alt={name}/>
      <h1>{name}</h1>
      <p>{age}</p>
    </li>
  )
}
