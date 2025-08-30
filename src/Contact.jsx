import React, { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for contacting EVO Developers! We’ll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="contact-container">
      <header className="contact-header">
        <h1>Contact EVO Developers</h1>
        <p>We’d love to hear from you! Fill out the form or use the details below to connect with us.</p>
      </header>

      <section className="contact-section">
        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="contact-form">
          <label>Name</label>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Message</label>
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit">Send Message</button>
        </form>

        {/* Contact Information */}
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p><strong>Company:</strong> EVO Developers</p>
          <p><strong>Name:</strong> Nikhil R G</p>
          <p><strong>Email:</strong> nikhil@evogmail.com</p>
          <p><strong>Phone:</strong> +91-7777777777</p>
          <p><strong>Location:</strong> Nashik, Maharashtra, India</p>
        </div>
      </section>

      <footer className="contact-footer">
        © {new Date().getFullYear()} EVO Developers — Innovating the Future
      </footer>
    </div>
  );
}




