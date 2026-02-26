// import React from 'react'

// export default function Categories({categories, filterItems}) {

//   return (
//     <div>
//         <h3>Categories</h3>
//         {categories.map((category, index)=>(
//             <div key={index}>
//                 <button onClick={()=>filterItems(category)}>{category}</button>
//                 </div>
//         ))}
//         {/* <button onClick={filterItems("all")}>All</button>
//         &nbsp;&nbsp;
//         <button onClick={()=>filterItems("breakfast")}>breakfast</button> */}
//         </div>
//   )
// }

import React from 'react'

export default function Categories({categories, filterItems}) {
  return (
    <div>
      <h3>Categories</h3>
      {categories.map((category, index)=>{
        return <button type="button" key={index} 
        onClick={()=>filterItems(category)}>{category}</button>
      }
        // <div key={index}>
        //   <button onClick={()=>filterItems(category)}>{category}</button>
        //   </div>
      )}
      <hr/><hr/>
      </div>
  )
}


