import React from 'react'
import "../Styling/style.css";
import { decrease, removeItem, increase} from "../features/Cart/CartSlice"
import { useDispatch } from 'react-redux';
export default function CartItem({cart}) {
  const {title, price, id, img, amount}=cart
  const dispatch=useDispatch()

  return (
    <div key={id} className="cartitem-container">

         <img src={img} className="cart-item-image"/>
        <div>
        <p>{title}</p>
        <p>${price}</p>
         <button onClick={()=>dispatch(removeItem(id))}>Remove</button>
        </div> 
        <div>
           <button onClick={()=>dispatch(increase(id))}>+</button>
            <p>{amount}</p>
        
           <button onClick={()=>{
            if(amount ===1){
              // or
            // if(amount<=1){
              dispatch(removeItem(id))
            }
            else{
              dispatch(decrease(id))
            }
           }
            }>-</button>
            {/* or  */}
           {/* <button onClick={()=>dispatch(decrease({id}))}>-</button> */}
        </div>
    </div>
  )
}


