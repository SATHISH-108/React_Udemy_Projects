// import axios from 'axios'
// import React,{useEffect} from 'react'
// import authFetch from './authFetch';
// const randomUserUrl="https://randomuser.me/api";
// export default function Custominstance() {
//     const fetchData=async()=>{
//         try{
//             const response1=await authFetch("/react-store-products");
//             const response2=await axios(randomUserUrl);
//             // console.log(response1.data)
//             console.log(response2.data)
//         }
//         catch(error){
//             console.log(error.response1)
//         }
//     }
//     useEffect(()=>{
//         fetchData()
//     })
//   return (
//     <div>
//         <h1>Custominstance</h1>
//         <hr/><hr/>
//         </div>
//   )
// }



import axios from 'axios';
import React,{useEffect} from 'react'
import authFetch from './authFetch';
export default function Custominstance() {
    const randomUserUrl="https://randomuser.me/api";
    const fetchData=async ()=>{
        try{
        const response=await authFetch("/javascript-store-products");
        const res2=await axios(randomUserUrl);
        const data=response.data
        const data2=res2.data
        console.log(data2);
        }
        catch(error){
            console.log(error.response)
        }
    }
    useEffect(()=>{
        fetchData()
    },[])
  return (
    <div>
        <h2>Custominstance</h2>
        <hr/><hr/>
        </div>
  )
}
