import React, { useContext, useEffect, useState } from "react";

export const appContext = React.createContext();
export const useGlobalContext = () => {
  return useContext(appContext);
};
// Composition Method childrenn u can write any name instead of Provider
const url="https://www.thecocktaildb.com/api/json/v1/1/search.php?s="
export default function Provider({children}) {
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("a");
  const [cocktails, setCocktails] = useState([]);
  const fetchDrinks=async ()=>{
    try{
      const response=await fetch(`${url}${searchTerm}`);
      const data=await response.json()
      const {drinks}=data
      setCocktails(drinks);
      // const {drinks}=data
      // if(drinks){
      //   const newCocktails=drinks.map((item)=>{
      //     const {idDrink, strDrink, strDrinkThumb, strAlocoholic, strGlass}=item
      //   return {
      //     id:idDrink,
      //     name:strDrink,
      //     image:strDrinkThumb,
      //     info:strAlocoholic,
      //     glass:strGlass, 
      //   }
      //   })
      //   setCocktails(newCocktails)
      // }
      // else{
      //   setCocktails([]);
      // }
    }
    catch(error){
      // console.log(error)
    }
   

  }
  useEffect(()=>{
    fetchDrinks()
  }, [searchTerm])
  return (
    <div>
      <appContext.Provider
        value={{ loading, searchTerm, cocktails, setSearchTerm }}>
        {children}
      </appContext.Provider>
    </div>
  );
};

