import React, { useState } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setMenuOpen((prev) => !prev);
  };

  return (
    <div className="container">
      <div className="logo">
        <img src="Evo_Logo.png" alt="" />
      </div>
      <div className="left_section">
        <div className="name">
        <h1>EVO Developers</h1>
          
        </div>
      </div>
      <div className="right_section">
        <div className="button">
          <nav>
            <div className="link">
              <button className="hamburger" onClick={handleMenuToggle} aria-label="Toggle navigation">
                <span></span>
              </button>
              <div className={`nav-links${menuOpen ? " active" : ""}`}>
                <Link className="nav-link" to="/">
                  Home
                </Link>
                <Link className="nav-link" to="/About">
                  About
                </Link>
                <Link className="nav-link" to="/Contact">
                  Contact
                </Link>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}
