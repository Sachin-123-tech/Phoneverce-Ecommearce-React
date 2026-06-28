import React from "react";
import { NavLink } from "react-router-dom";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h2>PhoneVerse</h2>
          <p>
            Explore the latest smartphones, compare features, and discover the
            best mobile technology all in one place.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>  <NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/shoping">Shoping</NavLink></li>
            <li><NavLink to="/about">About Us</NavLink></li>
            <li><NavLink to="/contact">Contact Us</NavLink></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Categories</h3>
          <ul>
            <li>Apple</li>
            <li>Samsung</li>
            <li>Xiaomi</li>
            <li>OnePlus</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Info</h3>
          <p>📍 New Delhi, India</p>
          <p>📧 support@phoneverse.com</p>
          <p>📞 +91 9876543210</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 PhoneVerse. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
