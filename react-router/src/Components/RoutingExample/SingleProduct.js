import React from 'react'
import { Link, useParams } from 'react-router-dom'
import products from "./data";
export default function SingleProduct() {
    const {productId}=useParams();
    const product=products.find((product)=>product.id===productId)
  return (
    <div>
        <h2>Single Products</h2>
        <hr/><hr/>
        <img src={product.image} />
        <p>{product.name}</p>
        <br/>
        <Link to="/products"><button>Back To Products</button></Link>
<br/><br/>
        </div>
  )
}
