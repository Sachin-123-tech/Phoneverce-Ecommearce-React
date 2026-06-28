// pages/ProductDetails.jsx

import React from "react";
import { useLoaderData ,useNavigate} from "react-router-dom";

export default function GetcardDetails() {
  const product = useLoaderData();
  const navigate = useNavigate();

  return (
    <div className="card">
      <div className="card-details">
      <div className="image">
        <img src={product.thumbnail} alt={product.title} />
      </div>
      <div className="text-"> 
      <h1>{product.title}</h1>
      <h3>Price: ${product.price}</h3>
      <p>{product.description}</p>
      </div>
      </div>
      <button className="back_button" onClick={() => navigate(-1)}>
        Go Back
      </button>
    </div>
  );
}