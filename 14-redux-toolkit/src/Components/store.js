// import {configureStore} from "@testing-library/react"

import {configureStore} from "@reduxjs/toolkit"
import cartReducer from "./features/Cart/CartSlice";
export const store=configureStore({
    reducer:{
cart:cartReducer
    }
})





















// import { configureStore } from "@reduxjs/toolkit";
// import cartReducer from"../Components/features/Cart/CartSlice"
// export const store=configureStore({
//     reducer:{
//         cart:cartReducer
//     }
// })

// console.log(store)