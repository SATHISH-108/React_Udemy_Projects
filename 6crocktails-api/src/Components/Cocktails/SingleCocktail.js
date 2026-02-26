import React, { useEffect, useState } from 'react'
// //useParams is using for display some specific item
import { useParams } from 'react-router'

export default function SingleCocktail() {
  const [loading, setLoading]=useState(false);
  const{id}=useParams();
  const url="https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i="
  // const fetchCocktail=async()=>{
  //   try{
  //   const response=await fetch(url)
  //   const data=await response.json()
  //   console.log(data)
  //   }
  //   catch(error){

  //   }
  // }

  useEffect(()=>{
    // fetchCocktail()
    fetch(`url${id}`)
    .then((response)=>response.json())
    .then((json)=>console.log(json));
  
  }, [])
  return (
    <div>
      <h4>SingleCocktail</h4>
      <hr/>;
      <p>{id}</p>
    </div>
  )
}
