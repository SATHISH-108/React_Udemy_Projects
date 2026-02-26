import React from 'react'
import SearchForm from "./SearchForm";
import CocktailList from "./CocktailList";

export default function Home() {
 
  return (
    <center>
        <h2>This is Home Page</h2>
        <SearchForm/>
        <CocktailList/>
        </center>
  )
}
