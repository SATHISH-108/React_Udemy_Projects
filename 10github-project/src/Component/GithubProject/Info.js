import React from 'react'
import "./index.css";
import { useGlobalContext } from '../UseContext/Context';
import { GoRepo, GoGist } from 'react-icons/go';
import { FiUsers, FiUserPlus } from 'react-icons/fi';
export default function Info() {
    const {githubUser, repos}=useGlobalContext();
    const {public_repos, public_gists, followers, following}=githubUser
    const  items=[
      {id:1, icon:<GoRepo/>, value:public_repos, label:"Repo"},
      {id:3, icon:<FiUsers/>, value:followers, label:"Followers"},
      {id:4, icon:<FiUserPlus/>, value:following, label:"following"},
      {id:2, icon:<GoGist/>, value:public_gists, label:"Gist"}
    ]
  return (
    <div className="info-container">
       {items.map((item)=>{
        const {id, icon, value, label}=item;
        return (
        <div key={id} className="list-container">
           <h4>{icon}</h4>
           <div className="label-value-list-item">
          <h5>{value}</h5>
          <h5>{label}</h5>
          </div>
       </div>
        )
})}
    </div>
  )
}
