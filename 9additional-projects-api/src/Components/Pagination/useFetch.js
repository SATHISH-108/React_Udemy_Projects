import { useEffect, useState } from 'react'
import peginate from './utils';
const url= 'https://api.github.com/users/john-smilga/followers?per_page=100'
export default function useFetch() {
    const [loading, setLoading]=useState(true);
    const [data, setData]=useState([]);
    const getProducts=async ()=>{
            const response=await fetch(url);
            const data=await response.json();
            // peginate(data)
            setData(peginate(data))
            setLoading(false)
    }
    useEffect(()=>{
        getProducts()
    },[])
  return {loading, data}
}
