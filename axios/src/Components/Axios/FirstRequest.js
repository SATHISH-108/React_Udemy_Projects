import React,{useEffect} from 'react'
import axios from "axios";

export default function FirstRequest() {
    const url="https://course-api.com/react-store-products";
    const fetchData=async ()=>{
        try{
        const response=await axios(url);
        const data= await response.data
        console.log(data);
        }
        catch(error){
            console.log(error.response)
        }
    }
    useEffect(()=>{
        fetchData()
    })
  return (
    <div>
        <p>FirstRequest</p>
        <hr/><hr/>

        </div>
  )
}

