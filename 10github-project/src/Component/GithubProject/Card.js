import React from 'react'
import { useGlobalContext } from '../UseContext/Context'
import { MdBusiness , MdLink, MdLocationOn} from "react-icons/md";
export default function Card() {
    const {githubUser}=useGlobalContext()
    const {avatar_url, html_url, name, company, blog, bio, location, twitter_username}=githubUser;

  return (
    <div className="card-container">
        <div className="user-card">
        <img src={avatar_url} alt={name} className="user-image"/>
        <h4>{name}</h4>
        <p>@{twitter_username || "john doe"}</p>
        <a href={html_url}>Follow</a>
        </div>
        <div>
        <p>{bio}</p>
        <p><MdBusiness></MdBusiness>{company}</p>
        <p><MdLocationOn></MdLocationOn>{location || "earth"}</p>
        <a href={`https://${blog}`}><MdLink></MdLink>{blog}</a>
        </div>
    </div>
  )
}
