import React from 'react'
import {useParams} from "react-router-dom";
import products from "../RoutingExample/data";
// console.log(data);
export default function SingleProduct() {
  const {productId}=useParams();
  // const product=products.find((product)=>product.id===productId)
  return (
    <div>
      <h2>SingleProduct</h2>
        {/* <h2>{pro}</h2> */}
<hr/><hr/>
{/* <p>{product.name}</p> */}
    </div>
  )
}
