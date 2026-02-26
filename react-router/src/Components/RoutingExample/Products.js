import React from 'react'
import products from "./data";
import{Link, useNavigate} from "react-router-dom";
export default function Products() {
  const navigate=useNavigate();
  console.log(navigate);
  return (
    <div>
        <h2>Products</h2>
        <hr/><hr/>
        {products.map((product)=>{
            const {id, name}=product 
            return (
                <div key={id}>
                    <h4>{name}</h4>
                    <Link to={`/products/${id}`}>More Info</Link>
                    </div>
            )
        })}
        <br/>
       <button onClick={()=>navigate("/")}>Back to Home</button>
        <br/><br/>
        </div>
  )
}
