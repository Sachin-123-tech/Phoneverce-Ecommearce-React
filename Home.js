import React from "react";
import { NavLink } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <section className="home">

      {/* Hero Section */}
      <div className="hero">
        <div className="hero-content">
          <h1>Discover The Latest Smartphones</h1>

          <p>
            Explore premium smartphones from top brands with
            advanced features, powerful performance, and modern designs.
          </p>

          <NavLink to="/shoping">
            <button>Shop Now</button>
          </NavLink>
        </div>
      </div>

      {/* Features */}
      <section className="features">
        <div className="feature-card">
          <h3>📱 Latest Devices</h3>
          <p>Browse the newest smartphones in the market.</p>
        </div>

        <div className="feature-card">
          <h3>⭐ Top Rated</h3>
          <p>Discover highly rated and popular devices.</p>
        </div>

        <div className="feature-card">
          <h3>💰 Best Prices</h3>
          <p>Compare products and find the best value.</p>
        </div>
      </section>

      {/* About Preview */}
      <section className="about-preview">
        <h2>Why PhoneVerse?</h2>

        <p>
          PhoneVerse helps users explore smartphones with
          detailed information, ratings, specifications,
          and pricing in a simple and organized way.
        </p>
      </section>

      {/* Stats */}
      <section className="stats">
        <div className="stat-box">
          <h2>100+</h2>
          <p>Smartphones</p>
        </div>

        <div className="stat-box">
          <h2>20+</h2>
          <p>Brands</p>
        </div>

        <div className="stat-box">
          <h2>10K+</h2>
          <p>Visitors</p>
        </div>

        <div className="stat-box">
          <h2>99%</h2>
          <p>User Satisfaction</p>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Ready To Explore?</h2>

        <p>
          Browse our smartphone collection and find
          your next favorite device today.
        </p>

        <NavLink to="/shoping">
          <button>Explore Smartphones</button>
        </NavLink>
      </section>

    </section>
  );
}