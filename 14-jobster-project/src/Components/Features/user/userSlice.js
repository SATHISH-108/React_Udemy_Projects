import {createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import customFetch from "../../Utils/axios";
import { addUserToLocalStorage, getUserFromLocalStorage, removeUserFromLocalStorage } from "../../Utils/localStorage";


const initialState={
    isLoading:false,
    // user:null,
    user:getUserFromLocalStorage(),
    isSidebaropen:false
};

export const registerUser=createAsyncThunk(
    "user/registerUser", 
    async (user, thunkAPI) => {
    // console.log(`Register User : ${JSON.stringify(user)}`)
    try{
        const resp=await customFetch.post("/auth/register", user);
        return resp.data
    }
    catch(error){
        return thunkAPI.rejectWithValue(error.response.data.msg)
    }
})

export const loginUser=createAsyncThunk(
    "user/loginUser", 
    async (user, thunkAPI) => {
    // console.log(`Register User : ${JSON.stringify(user)}`)
    try{
        const resp=await customFetch.post("/auth/login", user);
        return resp.data
    }
    catch(error){
        return thunkAPI.rejectWithValue(error.response.data.msg)
    }
})


const usersSlice=createSlice({
    name:"user",
    initialState,
    reducers:{
        toggleSidebar:(state)=>{
            state.isSidebaropen=!state.isSidebaropen
        },
        logoutUser:(state)=>{
            state.user=null
            state.isSidebaropen=false
            removeUserFromLocalStorage();
        }
    },
    extraReducers:{ 
        [registerUser.pending]:(state)=>{
            state.isLoading=true;
        },
        [registerUser.fulfilled]:(state, {payload})=>{
            const {user}=payload;
            state.isLoading=false;
            state.user=user;
            console.log(user)
            addUserToLocalStorage(user)
            console.log(`Hello There ${user.name}`);
            // toast.success(`Hello There ${user.name}`);
        },
        [registerUser.rejected]:(state)=>{
            state.isLoading=false;
        },
        [loginUser.pending]:(state)=>{
            state.isLoading=true;
        },
        [loginUser.fulfilled]:(state, {payload})=>{
            const {user}=payload;
            state.isLoading=false;
            state.user=user;
            // console.log(user)
            addUserToLocalStorage(user)
            console.log(`WELCOME BACK TO ${user.name}`)
        },
        [loginUser.rejected]:(state)=>{
            state.isLoading=false;
        }
    },
}); 

console.log(usersSlice)
export const {toggleSidebar, logoutUser}=usersSlice.actions

export default usersSlice.reducer