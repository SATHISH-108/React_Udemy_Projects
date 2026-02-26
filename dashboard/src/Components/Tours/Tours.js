// import React,{useState,useEffect} from 'react'
// import Tour from "./Tour";
// import Fear from "./Fear";
// export default function Tours() {
//     const [tours, setTours]=useState([]);
//     const [loading , setLoading]=useState(false);
//     const [readMore, setReadmore]=useState(false);
//     // console.log(tours)
//     const fetchTours=()=>{
//         fetch("https://course-api.com/react-tours-project")
//         .then((response)=>response.json())
//         .then((json)=>setTours(json))
//     }
//     useEffect(()=>{
//         fetchTours();
//     },[])
//     const removeItem=(id)=>{
//         const newTours=tours.filter((eachTour)=>eachTour.id!== id)
//         setTours(newTours);
//     }
   

//   return (
//    <div>
//     {loading ? <Tour/> : <Fear/>}
//     <hr/><hr/>
//     {tours.length===0 && <div>
//     <h1>No Tours Left</h1>
//     <button onClick={fetchTours}>Refresh</button>
//     </div>}

//     {tours.map((person)=>{
//         const {id,image,  name, price, info}=person;
//         return (
//             <div key={id}>
//                 <img src={image} alt={name}/>
//                 <p>{name}</p>
//                 <p>{price}</p>
//                 <p>{readMore ? info :info.substring(0, 200)}...</p>
// <button onClick={()=>setReadmore(!readMore)}>{readMore ? "ShowLess": "ReadMore"}</button>
// &nbsp; &nbsp;
// <button onClick={()=>removeItem(id)}>Not Interested</button>
//                 </div>
                
//         )
//     })}
//    </div>
//   )
// }





import React, { useEffect, useState } from 'react'
import Tour from "./Tour";
import Fear from "./Fear";

export default function Tours() {
    const [loading, setLoading]=useState(true);
    const [tours, setTours]=useState([]);
    const [readMore, setReadMore]=useState(false)
    
    const fetchTours=()=>{
        fetch("https://course-api.com/react-tours-project")
        .then((response)=>response.json())
        .then((json)=>setTours(json));
    }
    useEffect(()=>{
        fetchTours()
    },[])
    const deleteItem=(id)=>{
        const newTours=tours.filter((eachTour)=>eachTour.id !== id);
        setTours(newTours);
    }
  return (
    <center>
        {loading ? <Tour/>: <Fear/>}
        <hr/> <hr/>
        {tours.length===0 && <div>
            <h1>No Tours Left</h1>
            <button onClick={fetchTours}>Refresh</button>
        </div>}
        {tours.map((tour)=>{
            const {id, name, info,price, image}=tour;
            return(
                <div key={id}>
                    <img src={image} alt={name}/>
                    <p>{price}</p>
                    <p>{name}</p>
                    <p>{readMore ? info : info.substring(0, 100)}...</p>
          <button onClick={()=>setReadMore(!readMore)}>{readMore ? "ShowLess": "ReadMore"}</button>
              &nbsp; &nbsp;
        <button onClick={()=>deleteItem(id)}>Delete Item</button>
                </div>
            )
            
        })
        }
    </center>
  )
    }