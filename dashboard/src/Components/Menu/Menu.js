// import React,{useState} from 'react'
// import items from "./data";
// import Categories from './Categories';
// const allCategories=["all", ...new Set (items.map((each)=>each.category))];
// // console.log(allCategories);
// // console.log(allCategories);
// export default function Menu() {
//     const [data, setData]=useState(items);
//     const [categories, setCategories]=useState(allCategories);
//     //  console.log(categories);
//     // console.log(allCategories);
//     // console.log(data);
//     const filterItems=(category)=>{
//             const newItems=data.filter((each)=>each.category=== category)
//             setData(newItems);
//             console.log(category);
//     }
//   return (
//     <div>
//         <h1>Our Menu's</h1>
//         <hr/><hr/>
//         <Categories categories={categories} filterItems={filterItems}/>
//         <hr/>
//         {data.map((eachItem)=>{
//             const {id, category}=eachItem;
//             // const {id, img, title, category, price,desc}=eachItem;
//             return (
//                 <div key={id}>
//                           <h2>{category}</h2>
//                     {/* <img src={img} alt={title}/>
//                     <p>${price}</p>
//                     <p>{desc}</p> */}
//                     </div>
//             )
//         })}
//     </div>
//   )
// }






import React,{useState} from 'react'
import items from "./data";
import Categories from "./Categories";
const allCategories=["all",  ...new Set (items.map((item)=>item.category))];
export default function Menu() {
  const [data, setData]=useState(items);
  const [categories, setCategories]=useState(allCategories);
  const filterItems=(category)=>{
    // if(category==="all"){
    //   setData(items);
    // }
    // else{
    //   const newFiterItems=data.filter((item)=>item.category===category);
    //   setData(newFiterItems);
    // }
     console.log(category);
    const newFilterItems=data.filter((item)=>item.category===category);
     console.log(newFilterItems);
    setData(newFilterItems);
  }
  return (
    <center>
      <h1>Our Menu's</h1>
      <hr/><hr/>
      <Categories categories={categories} filterItems={filterItems}/>
      {data.map((item)=>{
        const {id, category}=item;
        return (
          <div key={id}>
            <h3>{category}</h3>
          </div>
        )
      })}
      </center>
  )
}

