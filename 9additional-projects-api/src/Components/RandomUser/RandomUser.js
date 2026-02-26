// import React,{useEffect, useState} from 'react'
// import {
//     FaEnvelopeOpen,
//     FaUser,
//     FaCalendarTimes,
//     FaMap,
//     FaPhone,
//     FaLock,
//   } from 'react-icons/fa'
//   export default function RandomUser() {
//     const [loading, setLoading]=useState(true);
//     const [person, setPerson]=useState(null)
//     const [title, setTitle]=useState("Name");
//     // const [email, setEmail]=useState("email");
//     // const [contactNumber, setContactNumber]=useState("contactNumber");
//     const [value, setValue]=useState();
//     // console.log(value)
//     const url="https://randomuser.me/api/"
//     const defaultImage="https://randomuser.me/api/portraits/men/75.jpg"
//     const getPerson=async ()=>{
//         try{
//             const response= await fetch(url)
//             const data= await response.json()
//             // console.log(data);
//             const person=data.results[0];
//             const {email, phone}=person;
//             const {first, last}=person.name;
//             const {large:image}=person.picture;
//             const {city, state, country, postcode}=person.location;
//            const {password}=person.login
//         // or
//         //    const {login:{password}}=person;
//         //   console.log(password);

//         const {age}=person.dob
//         const {number, name}=person.location.street
//         const newPerson={image, phone, email, password, age, name:`${first} ${last}`, street:`${number} ${name}`}
//         // console.log(newPerson);
//         setPerson(newPerson)
//         setLoading(false)
//         setTitle("name")
//         setValue(newPerson.name)
//         }
//         catch(error){
//         }
//     }
//     useEffect(()=>{
//         getPerson()
//     },[])
//     const handleValue=(e)=>{
//         if(e.target.classList.contains("icon")){
//             const newValue=e.target.dataset.label
//              console.log(newValue)
//             setValue(person[newValue])
// setTitle(newValue)
//         } 
//     }
//     return (
//     <div>
//         <h4>RandomUser</h4>
//         <img src={person ? person.image: defaultImage} alt="random-image"/>
//         <p>My {title} is</p>
//         <p>{value}</p>
//         <div>
//         <button className="icon" data-label="name" onMouseOver={handleValue}><FaEnvelopeOpen/></button>&nbsp;&nbsp;
//         <button className="icon" data-label="email" onMouseOver={handleValue}>< FaUser/></button>&nbsp;&nbsp;
//         <button  className="icon" data-label="age" onMouseOver={handleValue}><FaCalendarTimes/></button>&nbsp;&nbsp;
//         <button className="icon"data-label="street" onMouseOver={handleValue}><FaMap/></button>&nbsp;&nbsp;
//         <button className="icon" data-label="phone" onMouseOver={handleValue}><FaPhone/></button>&nbsp;&nbsp;
//         <button className="icon" data-label="password" onMouseOver={handleValue}><FaLock/></button>
//         </div>
//         <button onClick={getPerson}>{loading ? "Loading..." : "random User"}</button>
//         </div>
//   )
// }







//My Code  Perfect Working

import React,{useState, useEffect} from 'react'
import {
        FaEnvelopeOpen,
        FaUser,
        FaCalendarTimes,
        FaMap,
        FaPhone,
        FaLock,
      } from 'react-icons/fa'

      const url="https://randomuser.me/api/"
   const defaultImage="https://randomuser.me/api/portraits/men/75.jpg"
export default function RandomUser() {
    const [loading, setLoading]=useState(true);
    const [person, setPerson]=useState(null);
    const [title, setTitle]=useState("Name");
    const [value, setValue]=useState(null);
    console.log(person);
    const getPersonDetails=async()=>{
        try{
            const response=await fetch(url)
            const data=await response.json()
            const person=data.results[0]
            const {email, phone}=person;
            const {age}=person.dob;
            const {number, name}=person.location.street
            const {first, last}=person.name;
            const {large:image}=person.picture;
            const {password}=person.login;
           
            //         // or
            //         //    const {login:{password}}=person;
            //         //   console.log(password);
            const newPerson={image, email, phone, name:`${first} ${last}`, age, street:`${number} ${name}` ,password}
            // console.log(newPerson)
            setPerson(newPerson)
            setLoading(false)
        }
        catch(error){
        }
    }

    useEffect(()=>{
        getPersonDetails()
    },[])
    const handleValue=(e)=>{
        if (e.target.classList.contains("icon")){
            const newValue =e.target.dataset.label
            // console.log(result);
            setValue(person[newValue])
            setTitle(newValue)
        }
    }
  return (
    <div>
        <h4>RandomUser</h4>
        <img src={person? person.image: defaultImage} alt="random-user"/>
      <p>My {title} is </p>
      <p>{value}</p>
        <div>
            <button onMouseOver={handleValue} className="icon" data-label="name" ><FaEnvelopeOpen/></button>&nbsp;&nbsp;
            <button onMouseOver={handleValue} className="icon"  data-label="email" ><FaUser/></button>&nbsp;&nbsp;
            <button onMouseOver={handleValue} className="icon"  data-label="age" ><FaCalendarTimes/></button>&nbsp;&nbsp;
           <button onMouseOver={handleValue} className="icon"  data-label="street" ><FaMap/></button>&nbsp;&nbsp;
           <button onMouseOver={handleValue} className="icon" data-label="phone"  ><FaPhone/></button>&nbsp;&nbsp;
           <button onMouseOver={handleValue} className="icon"  data-label="password" ><FaLock/></button>
           </div>
           <button onClick={getPersonDetails}>{loading ? "Loading...":"Random User"}</button>
           <hr/>
        
        </div>
  )
}

