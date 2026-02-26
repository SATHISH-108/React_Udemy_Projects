import React from 'react'
import "../Styling/style.css"
import { clearCart , closeModal} from '../features/Cart/CartSlice'
import { useDispatch } from 'react-redux'
export default function Modal() {
    const dispatch=useDispatch()
  return (
    <div className='modal-container'>
        <div className="modal">
        <h2>Remove All Items From Your shopping Cart</h2>
        <div className="btn-container">
        <button onClick={()=>{
            dispatch(clearCart())
        }}>CONFIRM</button>
        <button onClick={()=>{
            dispatch(closeModal())
        }}>CANCEL</button>
        </div>
        </div>
    </div>
  )
}
