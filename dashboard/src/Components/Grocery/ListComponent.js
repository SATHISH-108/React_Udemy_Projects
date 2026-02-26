import React from 'react'
import { FiEdit,FiTrash} from "react-icons/fi";
export default function ListComponent({list, deleteItem, editItem}) {
    // console.log(list);
  return (
    <div>
        <h3>List Items</h3>
        <hr/><hr/>
        {list.map((each)=>{
            const {id, title}=each;
            return (
                <div key={id}>
                <p>{title}
            &nbsp; &nbsp;<button onClick={()=>editItem(id)}><FiEdit/></button> &nbsp; &nbsp;
            <button onClick={()=>deleteItem(id)}><FiTrash/></button> </p>
            </div>
            )
        })}
        </div>
  )
}
