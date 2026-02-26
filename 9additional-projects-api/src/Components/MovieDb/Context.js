import React, { useContext, useEffect, useState } from 'react'
export const appContext=React.createContext()
export const useGlobalContext=()=>{
  return useContext(appContext)
}
export const API_ENDPOINT = `https://www.omdbapi.com/?apikey=${process.env.REACT_APP_MOVIE_API_KEY}`
export default function AppProvider({children}) {
  const [loading, setLoading]=useState(false);
  const [error, setError]=useState(false);
  const [query, setQuery]=useState(false)
  const [movies, setMovies]=useState([]);
  const fetchMovies=async(url)=>{
    try{
      const response=await fetch(url)
      const data=await response.json()
      setMovies(data);
      // console.log(data)
    }
    catch(error){
      // console.log(error.response)
    }
  }

  useEffect(()=>{
    fetchMovies(`${API_ENDPOINT}&s=${query}`);
  },[])

  return (
    <div>
      <appContext.Provider value={{loading, error, movies}}>
        {children}
      </appContext.Provider>
      </div>
  )
}
