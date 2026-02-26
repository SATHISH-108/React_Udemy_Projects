import React from 'react'
import "./index.css";
import { useGlobalContext } from '../UseContext/Context'

export default function Followers() {
    const {followers}=useGlobalContext()
    console.log(followers);
  return (
    <div>
        <p>Followers</p>
        {followers.map((follower, index)=>{
            const{login, avatar_url, html_url}=follower;
            return (
                <div key={index} className="followers-list">
                    <img src={avatar_url} alt={login} className="follower-image"/>
                    <h4>{login}</h4>
                    <div>
                    <a href={html_url}>{html_url}</a>
                    </div>
                    </div>
            )
        })}
    </div>
  )
}
