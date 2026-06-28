 
import React from "react";
import "./about.css";

export default function About() {
  return (
    <section className="about">
      <div className="about-container">
        
        <div className="about-header">
          <h1>About PhoneVerse</h1>
          <p>
            Your trusted destination for exploring the latest smartphones,
            discovering new technology, and finding detailed product information
            all in one place.
          </p>
        </div>

        <div className="about-content">
          <h2>Who We Are</h2>
          <p>
            PhoneVerse is a smartphone-focused platform created to help users
            explore and learn about the latest mobile devices. We provide
            detailed product information, pricing, ratings, and specifications
            to make smartphone discovery simple and convenient.
          </p>

          <p>
            Whether you're looking for a flagship smartphone, a budget-friendly
            device, or the newest technology trends, our platform is designed
            to help you compare and understand different products before making
            a decision.
          </p>

          <h2>Our Mission</h2>
          <p>
            Our mission is to create a user-friendly platform where technology
            enthusiasts and everyday users can easily browse smartphones,
            explore their features, and stay updated with the fast-changing
            mobile industry.
          </p>

          <h2>What We Offer</h2>
          <ul>
            <li>📱 Latest Smartphone Collection</li>
            <li>⭐ Product Ratings & Reviews</li>
            <li>💰 Pricing Information</li>
            <li>🔍 Detailed Product Specifications</li>
            <li>🚀 Easy-to-Use Shopping Experience</li>
          </ul>

          <h2>Why Choose Us?</h2>
          <p>
            We focus on simplicity, reliability, and accessibility. Our goal is
            to provide a clean and organized experience so users can quickly
            find the smartphone information they need without unnecessary
            complexity.
          </p>

          <h2>Our Vision</h2>
          <p>
            We aim to become a trusted platform for smartphone enthusiasts by
            offering accurate information, a modern user experience, and easy
            access to the latest mobile technology.
          </p>
        </div>

        <div className="about-footer">
          <h3>Thank You For Visiting PhoneVerse</h3>
          <p>
            We appreciate your support and look forward to helping you discover
            the perfect smartphone for your needs.
          </p>
        </div>

      </div>
    </section>
  );
}