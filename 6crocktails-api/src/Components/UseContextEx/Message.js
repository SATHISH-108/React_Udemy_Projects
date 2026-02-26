import React from 'react'
import { appContext } from './Chat'
import {userDetails} from"./Chat";
import GrandChild from './GrandChild'
export default function Message() {
    const value=userDetails();
    // console.log(value);
  return (
    <div>
        <hr/>
        <h2>MessagePage</h2>
        <p>{value.userName}</p>
        <p>{value.age}</p>
        <p>{value.location}</p>
        {/* <appContext.Consumer>
            {(value)=><div>
                <p>{value.userName}</p>
                <p>{value.age}</p>
                <p>{value.location}</p>
                </div>}
        </appContext.Consumer> */}
        <hr/>
        <GrandChild/>
        
        </div>
  )
}
