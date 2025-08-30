import React from "react";
import "./About.css";

export default function About() {
  return (
    <div className="about-container">
      <header className="about-header">
        <h1>About EVO Developers</h1>
        <p>
          At EVO Developers, we are a forward-thinking company passionate about building
          impactful solutions across software, hardware, AI, and IoT. We believe in
          transforming ideas into products that make a difference in everyday life.
        </p>
      </header>

      <section className="about-section">
        <h2>Our Vision</h2>
        <p>
          To be a leader in innovative technology solutions by designing products
          that connect the digital and physical worlds seamlessly.
        </p>
      </section>

      <section className="about-section">
        <h2>Our Mission</h2>
        <p>
          We aim to deliver high-quality, user-friendly, and futuristic tech products.
          From e-commerce platforms to IoT devices, our goal is to create solutions
          that serve both individuals and businesses.
        </p>
      </section>

      <section className="about-section">
        <h2>Core Areas of Work</h2>
        <ul>
          <li>Web Development (React, Django, Flask)</li>
          <li>Mobile App Development (React Native & Expo)</li>
          <li>IoT Solutions (ESP32, Raspberry Pi, Arduino)</li>
          <li>AI & Data-Driven Applications</li>
          <li>Cloud & Server Systems</li>
        </ul>
      </section>

      <footer className="about-footer">
        © {new Date().getFullYear()} EVO Developers — Innovating the Future
      </footer>
    </div>
  );
}
