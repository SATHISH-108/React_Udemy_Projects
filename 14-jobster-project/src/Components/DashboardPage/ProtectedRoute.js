import React from 'react'
import {useSelector} from "react-redux";
import { Navigate } from 'react-router-dom';
// import { useNavigate } from 'react-router-dom';
const ProtectedRoute=({children}) =>{
    const {user}=useSelector((state)=>state.user)
    // const navigate=useNavigate()
    if(!user){
        return <Navigate to="/landing"/>
        // return navigate("/landing") not best pratice for ProtectedRoute
    }
    return children
}
export default ProtectedRoute