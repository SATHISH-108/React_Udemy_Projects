import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import cartItems from "../../CartItemsData/CartItemsData";
import CartItemsData from "../../CartItemsData/CartItemsData"
import axios from "axios"
const url = 'https://course-api.com/react-useReducer-cart-project';
const initialState={
    // cartItems:CartItemsData,
    cartItems:[],
amount:4,
total:10,
isLoading:true,
isOpen:false,
isLoading:true
}

// createAsyncThunk(action, callbackFunction)
// actionType
// callback function
// life cycle action


// export const getCartItems=createAsyncThunk(
//     "Cart/getCartItems", ()=>{
//         return fetch(url)
//         .then((resp)=>resp.json())
//         .catch((err)=>console.log(err))
//     }
// )

//or

export const getCartItems=createAsyncThunk("Cart/getCartItems", 
    async(name, thunkAPI)=>{
        try{
            // console.log(name)
            // console.log(thunkAPI)
            // console.log(thunkAPI.getState())
            // thunkAPI.dispatch(openModal())
            let response=await axios(url)
            // console.log(response)
            return response.data
            // let data=await response.data
            // return data
        } 
        catch(err){
            console.log(err)
            return thunkAPI.rejectWithValue("something went wrong")
        }
    }

)

const cartSlice=createSlice({
    name:"cart",
    initialState,
    reducers:{
        clearCart:(state)=>{
            // state.cartItems=[]
            return {cartItems:[]}
        },
        removeItem:(state, action)=>{
            // action is an argument means passed an id(arg) from function call
            // console.log(action)
            let itemId= action.payload
            state.cartItems=state.cartItems.filter((item)=>item.id !== itemId)
        },
        increase:(state, action)=>{
            let itemId=action.payload
            console.log(itemId)
            const cartItem=state.cartItems.find((item)=>item.id===itemId);
            cartItem.amount=cartItem.amount+1
        },
         decrease:(state, action)=>{
            let itemId=action.payload
            console.log(itemId)
            let cartItem=state.cartItems.find((item)=>item.id=== itemId)
            cartItem.amount=cartItem.amount-1
        },

//or

        // decrease:(state, {payload})=>{
        //     const cartItem=state.cartItems.find((item)=>item.id=== payload.id)
        //     cartItem.amount=cartItem.amount-1
        // }

        // calculateTotals:(state)=>{
        //     let amount=0;
        //     let total=0;
        //     state.cartItems.forEach((item)=>{
        //         amount+= item.amount
        //         total+=item.amount
        //     })
        // }
        calculateTotals:(state)=>{
            let amount=0;
            let total=0;
            state.cartItems.forEach((item)=>{
                // amount+=item.amount;
                // total+=item.amount*item.price
                amount=amount+item.amount
                total=total+item.amount*item.price
            })
            state.amount=amount
            state.total=total
        },
        openModal:(state)=>{
            state.isOpen=true
        },
        closeModal:(state)=>{
            state.isOpen=false
        }

    },
    // extraReducers:{
    //     [getCartItems.pending]: (state)=>{
    //         state.isLoading=true
    //     },
    //     [getCartItems.fulfilled]: (state, action)=>{
    //         // console.log(action)
    //         state.isLoading=false
    //         state.cartItems=action.payload
    //     },
    //     [getCartItems.rejected]:(state)=>{
    //         state.isLoading=false
    //     }
    // }

    // or



    //Builder callback Notation it avoids errors in
    extraReducers:(builder)=>{
        builder.addCase(getCartItems.pending, (state)=>{
            state.isLoading=true
        })
        .addCase(getCartItems.fulfilled, (state, action)=>{
            state.isLoading=false
            state.cartItems=action.payload
        })
        .addCase(getCartItems.rejected, (state, action)=>{
            state.isLoading=false
        })
    }


})
// console.log(cartSlice.actions)
export  const {clearCart, removeItem, increase, decrease, calculateTotals, openModal, closeModal}=cartSlice.actions
export default  cartSlice.reducer;




