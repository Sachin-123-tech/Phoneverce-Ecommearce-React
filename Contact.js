import React from "react";
import "./contact.css";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { Form } from "react-router-dom";

export const contactData   = async ({ request }) => {
 try {
     const formData = await request.formData();

  const data = Object.fromEntries(formData);

  console.log(data);

  return null;

}
catch (error) {
    console.error('Error fetching contact data:', error);
}
}
export default function Contact() {
  return (
    <section className="contact-page">

      {/* Hero Section */}
      <div className="contact-hero">
        <h1>Contact Us</h1>
        <p>
          We'd love to hear from you. Send us your questions,
          feedback, or suggestions.
        </p>
      </div>

      {/* Contact Cards */}
      <div className="contact-cards">
        <div className="contact-card">
          <h3>📍 Address</h3>
          <p>New Delhi, India</p>
        </div>

        <div className="contact-card">
          <h3>📧 Email</h3>
          <p>support@example.com</p>
        </div>

        <div className="contact-card">
          <h3>📞 Phone</h3>
          <p>+91 9876543210</p>
        </div>
      </div>

      {/* Contact Form */}
      <div className="contact-container">
        <div className="contact-form">
          <h2>Send Message</h2>

          <Form method="POST" action="/contact">
            <input type="text" placeholder="Full Name" required name="text" />
            <input type="email" placeholder="Email Address" required name="email" />
            <input type="tel" placeholder="Phone Number" name="phone" />
            <input type="text" placeholder="Subject"  name="message" />
            <textarea
              rows="6"
              placeholder="Write your message..."
            ></textarea>

            <button type="submit">
              Send Message
            </button>
          </Form>
        </div>

        <div className="contact-info">
          <h2>Get In Touch</h2>

          <p>
            Have questions about our products or services?
            Our team is ready to help you.
          </p>

          <div className="info">
            <h4>Working Hours</h4>
            <p>Monday - Saturday</p>
            <p>9:00 AM - 7:00 PM</p>
          </div>

          <div className="info">
            <h4>Customer Support</h4>
            <p>24/7 Available</p>
          </div>
        </div>
      </div>

      {/* Social Media */}
      <div className="social-section">
        <h2>Follow Us</h2>

        <div className="social-links">
          <a href="#" target="_blank" rel="noopener noreferrer">
            <FaFacebook />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <FaInstagram />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <FaLinkedin />
          </a>
        </div>
      </div>

      {/* FAQ */}
      <div className="faq-section">
        <h2>Frequently Asked Questions</h2>

        <div className="faq-item">
          <h4>How long does support take?</h4>
          <p>Usually within 24 hours.</p>
        </div>

        <div className="faq-item">
          <h4>Can I track my order?</h4>
          <p>Yes, tracking details are sent by email.</p>
        </div>

        <div className="faq-item">
          <h4>Do you offer refunds?</h4>
          <p>Yes, according to our refund policy.</p>
        </div>
      </div>

      {/* Newsletter */}
      <div className="newsletter">
        <h2>Subscribe To Newsletter</h2>

        <p>
          Get updates about new products and offers.
        </p>

        <div className="newsletter-form">
          <input
            type="email"
            placeholder="Enter your email"
          />
          <button>Subscribe</button>
        </div>
      </div>

    </section>
  );
}