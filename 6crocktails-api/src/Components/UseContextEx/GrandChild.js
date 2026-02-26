import React from 'react'
import { appContext, userDetails } from './Chat'
// import { userDetails } from './Chat';
export default  function GrandChild() {
    const {setUserName, userName}=userDetails();
    // console.log(value);
    return (
      <div>
        <h2>GrandChild</h2>
        <p>My Name Is {userName}</p>
        <input type="text" 
        onChange={(e)=>setUserName(e.target.value)}/>
        {/* <appContext.Consumer >
            {(value)=><div>
                <p>My Name Is Sathish {value.userName}</p>
                <input type="text" value={value.userName}
                onChange={(e)=>value.setUserName(e.target.value)}/>
                </div>}
        </appContext.Consumer> */}
        </div>
    )
  
}
