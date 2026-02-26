import axios from 'axios'
import React,{useEffect} from 'react'

export default function GlobalInstance() {
    const productsUrl="https://course-api.com/react-store-products";
    const randomUserUrl="https://randomuser.me/api";
    const fetchData=async()=>{
        try{
        const response1=await axios(productsUrl)
        const response2=await axios(randomUserUrl)
        const data1=await response1.data
        const data2=await response2.data
        console.log(data1);
        console.log(data2);
        }
        catch(error){
            console.log(error.response1)
        }
    }
    useEffect(()=>{
        fetchData()
    },[])
  return (
    <div>
        <h2>Axios Tutorial</h2>
        <h2>Global Instance</h2>
        <hr/><hr/>

        </div>
  )
}
