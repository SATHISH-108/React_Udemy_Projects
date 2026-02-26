import React from 'react'
import ReactStars from "react-rating-stars-component";

export default function Rating() {
    const changingRating=(rating)=>{
        alert(`you have given ${rating} star rating for us.`)

    }
  return (
    <div>
        <h4>Rating</h4>
        {/* <ReactStars count={5} size={40} activeColor="red" 
        isHalf={true} onChange={changingRating}/> */}
        
        
        {/* or */}


        <ReactStars
    count={5}
    onChange={changingRating}
    size={24}
    isHalf={true}
    emptyIcon={<i className="far fa-star"></i>}
    halfIcon={<i className="fa fa-star-half-alt"></i>}
    fullIcon={<i className="fa fa-star"></i>}
    activeColor="#ffd700"
  />,
        </div>
  )
}
