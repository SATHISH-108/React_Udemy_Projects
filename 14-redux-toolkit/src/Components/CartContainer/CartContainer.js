import React from 'react'
import CartItem from "../CartItem/CartItem"
import { useSelector, useDispatch } from 'react-redux'
import { clearCart, openModal } from '../features/Cart/CartSlice';
export default function CartContainer() {
  const dispatch=useDispatch()
    const{cartItems, amount, total}=useSelector((store)=>store.cart)
  if(amount<1){
    return(
    <div>
        <h4>YOUR BAG</h4>
        <h4>Is Currently Empty</h4>
        </div>
    )
  }
  else{
  return (
    <div>
        <h4>YOUR BAG</h4>
        {cartItems.map((cart)=>
<CartItem cart={cart} key={cart.id}/>
        )}
         <hr/>
        <footer className="footer">
          
        <p>Total</p>
        <p>$ {total}</p>
        </footer>
        <button onClick={()=>{
          dispatch(openModal())
          // dispatch(clearCart())
        }
        }>Clear Cart</button>
    </div>
  )
        }
    }






