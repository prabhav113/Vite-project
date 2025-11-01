import React from "react";
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      {/* LEFT LOGO SECTION */}
      <div className="logo-section">
        <div className="logo-box">
          <span className="logo-initials">skf</span>
        </div>
        <div className="logo-text">
          <h2>SK FORTUNE GROUP</h2>
          <p>A VENTURE BY SATISH KORADE</p>
        </div>
      </div>

      {/* MIDDLE NAVIGATION LINKS */}
      <nav className="nav-links">
        <a href="#">Home</a>
        <a href="#">Projects</a>
        <a href="#">Gallery</a>
        <a href="#">Contact</a>
      </nav>

      {/* RIGHT SIDE BUTTONS */}
      <div className="header-right">
        <a href="tel:+919876543210" className="call-icon">📞</a>
        <button className="contact-btn">Get Quote</button>
      </div>
    </header>
  );
}








