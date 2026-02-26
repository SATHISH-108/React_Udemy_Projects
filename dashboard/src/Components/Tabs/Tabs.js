import React ,{useState, useEffect}from 'react'

export default function Tabs() {
    const [loading, setLoading]=useState(false);
    const [jobs, setJobs]=useState([]);
    const [index, setIndex]=useState(0);
    const {id, title}=jobs[index];
    console.log(jobs);
    console.log(jobs[index])
    const url="https://course-api.com/react-tabs-project";
    const fetchJobs=async ()=>{
        const response=await fetch(url)
        const newJobs=await response.json()
        setJobs(newJobs);
    }
    useEffect(()=>{
        fetchJobs()
    },[]);
    // if(loading){
    //     return (
    //         <div>
    //             <h1>Loading...</h1>
    //         </div>
    //     )
    // }
    // return <h1>write function...</h1>
  return (
    <center>
        <h2>EXpierence</h2>
        <hr/>
        {/* <p>{title}</p> */}
    </center>
  )
}
