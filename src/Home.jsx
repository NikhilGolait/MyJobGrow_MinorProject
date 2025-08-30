import React from "react";
import "./Home.css";






export default function Home() {
  const projects = [
    "Bmart – An e-commerce platform integrating Django and React for a smooth shopping experience.",
    "Flask_App Website – Scalable web apps built using Flask.",
    "Gym Finder App – Fitness location discovery with Django backend and React/Expo frontend.",
    
    "Raspberry Pi Cloud Server – Private home-based cloud with MySQL & GraphQL API.",
    "Online Voting System – Secure web and Android app voting platform.",
    "RFID Attendance System – Arduino Uno-based attendance tracker using RFID cards.",
    "Credit Card Fraud Detection System – Front-end system for suspicious transaction detection.",
    "Bluetooth Real-Time Audio Transfer App – Streams audio to Bluetooth devices using React/Expo and Java.",
    "Assistive Device for the Blind – Vision-substitute tech inspired by BrainPort.",
    "Product Counter (ESP8266) – IR sensor & 7-segment display-based counter."
  ];





  return (
    <div className="evo-container">
      <header className="evo-header">
        <h1>EVO Developers</h1>
        <p>Innovating the future through software, hardware, AI, and IoT solutions.</p>
      </header>

      <section className="projects-section">
        <h2>Future Planned Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <h3>Project {index + 1}</h3>
              <p>{project}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="evo-footer">
        © {new Date().getFullYear()} EVO Developers — Building the Future
      </footer>
    </div>
  );
}



