import React from 'react'
import "./Card.css"
import { NavLink } from 'react-router-dom';
export default function Card({iteam}) {
  const {thumbnail,id} = iteam

  return (
    
     <div className="all_card">
      <div className="single_card">
        
      
  <div className="card-image">
    <img src={thumbnail} alt={iteam.title} />
  </div>  
    <p>{iteam.title}</p>
    <NavLink to={`/shoping/${id}`}>
      <button>Watch Now</button>
    </NavLink>
</div>
</div>
    
  )
}

