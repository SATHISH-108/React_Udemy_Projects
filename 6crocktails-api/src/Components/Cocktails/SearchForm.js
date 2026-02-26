// import React from 'react'
// import { useGlobalContext } from './ContextEx'

// export default function SearchForm() {
//   const {setSearchTerm}=useGlobalContext();
//   return (
//     <div>
//       <h4>SearchForm</h4>
//       <hr/>
//       <input type="text" placeholder="ENTER NAME" 
//       onChange={(e)=>setSearchTerm(e.target.value)}/>
//       </div>
//   )
// }



import React,{useEffect, useRef} from 'react'
import { useGlobalContext } from './ContextEx'
import "./index.css"
export default function SearchForm() {
  useEffect(()=>{
    searchValue.current.focus()
  },[])
  const searchValue=useRef();
  const {setSearchTerm}=useGlobalContext();
 const submitHandler=(e)=>{
  e.preventDefault();
 }
  return (
    <div>
      <form onSubmit={submitHandler}>
        <label htmlFor='name'>Search Your Favourite Cocktail</label>
        <br/>
        <input type="text" placeholdrer="Enter Name" id="name"
        ref={searchValue}
        onChange={()=>setSearchTerm(searchValue.current.value)}
        />
      </form>
    </div>
  )
}
