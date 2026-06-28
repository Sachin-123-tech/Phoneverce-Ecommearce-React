import React from "react";
import { NavLink } from "react-router-dom";
import "./Error.css";

export default function Error() {
  return (
    <section className="error-page">
      <div className="error-container">

        <div className="error-code">
          <h1>404</h1>
        </div>

        <h2>Oops! Smartphone Not Found</h2>

        <p>
          The page you are looking for doesn't exist or may have been moved.
          Let's get you back to exploring the latest smartphones.
        </p>

        <div className="error-buttons">
          <NavLink to="/">
            <button className="home-btn">
              Back To Home
            </button>
          </NavLink>

          <NavLink to="/shoping">
            <button className="shop-btn">
              Explore Phones
            </button>
          </NavLink>
        </div>

      </div>
    </section>
  );
}