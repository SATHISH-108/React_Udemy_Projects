// import React ,{useState}from 'react'
// import ListComponent from './ListComponent';
// // import AlertComponent from "./Alert";
// export default function Grocery() {
//     const [name, setName]=useState("");
//     const [list, setList]=useState([]);
//     const [isEdit, setIsEdit]=useState(false);
//     const [editId, setEditId]=useState();
//     const [alert, setAlert]=useState({show:false, msg:""});

//     const editItem=(id)=>{
//         const specificItem=list.find((item)=>item.id===id);
//         setIsEdit(!isEdit);
//         setEditId(id)
//         setName(specificItem.title);
//         console.log(name)

//     }
//     const delteItem=(id)=>{
//         const newList=list.filter((each)=>each.id!== id)
//         setAlert({show:!alert.show , msg:"Item Deleted"})
//         setList(newList)
//     }
//     const submitHandler=(e)=>{
//         e.preventDefault()
//         if(!name){
//             setAlert({show:true, msg:"Please Enter Value"})
//         }
//         else if(name && isEdit){
//             setList(
//             list.map((item)=>{
//                 if(item.id=== editId){
//                     return {...item, title:name}
//                 }
//                 return item
//             }))
//             setName("");
//             setEditId(null);
//             setIsEdit(false)
//             setAlert({show:!alert.show, msg:"edited Item Is Added"})
//         }
//         else{
//         setAlert({show:!alert.show, msg:"Item added to the list"})
//         const newItem={id: new Date().getTime().toString(), title:name}
//         setList([...list, newItem]);
//          console.log(list);
//          setName(" ");
//         }
//     }
//     // showAlert=(show=false, msg="")=>{
//     //     setAlert({show, msg})
//     // }
//     const clearList=()=>{
//         setAlert({show:!alert.show, msg:"Empty List"})
//         setList([]);

//     }
//   return (
//     <div>
//         <h3>Grocery Bud</h3>
//         {/* <AlertComponent alert={alert}/> */}
//         {alert && <h2>{alert.msg}</h2>}
//         <form onSubmit={submitHandler}>
//             <input type="text" placeholder="Enter Name" 
//             id="name" name="name" onChange={(e)=>setName(e.target.value)}/>
//             &nbsp; &nbsp;
//             <button type="submit">{isEdit? "EDIT" : "SUBMIT"}</button>
//         </form>
//         <ListComponent list={list} deleteItem={delteItem} editItem={editItem}/>
//         {/* {list.map((each, index)=>{
//             return <p key={index}>{each}</p>
//         })} */}
//         <button onClick={clearList}>Clear Items</button>
//     </div>
//   )
// }






//OR   MY CODE






//My CODE       MY VIEW 


import React,{useEffect, useState} from 'react'
import {  FiEdit, FiTrash} from "react-icons/fi";

const getLocalStorage=()=>{
    const list=localStorage.getItem("list");
    console.log(list);
    if(list){
        return JSON.parse(localStorage.getItem("list"));
    }
    else{
        return []
    }
}

export default function Grocery() {
    const [name, setName]=useState();
    const [list, setList]=useState(getLocalStorage());
    // const [list, setList]=useState([]);
    const [isEdit, setIsEdit]=useState(false)
    const [editId, setEditId]=useState();
    const [alert, setAlert]=useState({show:false, msg:""})
    const editItem=(id)=>{
        const specificItem=list.find((item)=>item.id===id)
        setIsEdit(!isEdit);
        setName(specificItem.title);
        setEditId(id)
    

    }
    const deleteItem=(id)=>{
        const newList=list.filter((item)=>item.id !== id)
        setAlert({show:!alert.show, msg:"Item Deleted"})
        setList(newList);
        if(newList.length===0){
            setAlert({show:!alert.show, msg:"Empty List"})
        }
    }
    const submitHandler=(e)=>{
        e.preventDefault()
        if(!name){
            setAlert({show:!alert.show, msg:"Enter Value"})
        }
        else if(name && isEdit){
            setList(
                list.map((item)=>{

                    if(item.id=== editId){
                        return {...item, title:name}
                    }
                    else{
                        return item;
                    }
        })
                
            )
            setName("");
            setIsEdit(false);
            setAlert({show:!alert.show, msg:"Edited Value Added"})

        }
        else{
            const newItem={id:new Date().getTime().toString(), title:name}
    //    const newItem= {id:new Date().getTime().toString(), name};
            setList([...list,newItem])
        setAlert({show:!alert.show, msg:"New Item Is Added"})
        setName("");

        }
    }
    useEffect(()=>{
        localStorage.setItem("list", JSON.stringify(list))
    })
  return (
    <div>
        <h2>Grocery Bud</h2>
        <hr/>
        <form onSubmit={submitHandler}>
            <input type="text" placeholder="Enter Value"
            onChange={(e)=>setName(e.target.value)}/>&nbsp; &nbsp;
            <button type="submit">{isEdit ? "EDIT" : "SUBMIT"}</button>
        </form>
        <hr/>
        {setAlert ? <h2>{alert.msg}</h2> : null}
        {list.map((item)=>{
            const {id, title}=item;
            console.log(id);
            return (
                <div key={id}>
                    <p >{title} &nbsp; &nbsp;
                    <FiEdit onClick={()=>editItem(id)}/>&nbsp; &nbsp;
                    <FiTrash onClick={()=>deleteItem(id)}/> </p>
                </div>
            )
        })}
        <button onClick={()=>setList([])}>Clear Items</button>
    </div>
  )
}



