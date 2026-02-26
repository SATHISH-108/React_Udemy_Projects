import React from 'react'
import "./index.css";
export default function Follower({item}) {
    const {avatar_url, html_url, login}=item;
  return (
    <div className="follower-container">
        <div className="list-item">
        <img src={avatar_url} alt={html_url} className="image"/>
        <p>{login}</p>
        <button>View Details</button>
        </div>
        </div>
  )
}
