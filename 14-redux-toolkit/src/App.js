
import './App.css';
import CartContainer from './Components/CartContainer/CartContainer';
import Navbar from './Components/Navbar/Navbar';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { calculateTotals, getCartItems } from './Components/features/Cart/CartSlice';
import Modal from "./Components/Modal/Modal"
import cartItems from './Components/CartItemsData/CartItemsData';
function App() {
 const {cartItems, isOpen, isLoading}=useSelector((state)=>state.cart)
  const dispatch=useDispatch()
  useEffect(()=>{
    dispatch(calculateTotals())
  }, [cartItems]);

useEffect(()=>{
  dispatch(getCartItems("sathish"))

},[])
  if(isLoading){
    return (
      <div>
        <h1>Loading...</h1>
      </div>
    )
  }
  return (
    <div className="App">
      {isOpen &&
      <Modal/>}
      <Navbar/>
      <CartContainer/>
    </div>
  );
}

export default App;
