import React from 'react'
import products from '../RoutingExample/data';
import {Link} from "react-router-dom";
export default function Products() {
  return (
    <div>
    <h2>Products</h2>
    <hr/><hr/>
    {products.map((product)=>{
        const {id, name}=product;
        return (
            <div key={id}>
                <p>{name}</p>
                <Link to={`/products/:${id}`}>More Info</Link>
            </div>

        )
    })}
        </div>
  )
}
