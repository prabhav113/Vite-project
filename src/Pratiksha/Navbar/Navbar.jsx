
import React from "react";
import "./Navbar.css";
import logo from "../../Assects/skf_logo.png"; // optional

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <img src={logo || "https://via.placeholder.com/140x50?text=SK+Fortune"} alt="SK Fortune" />
      </div>

      <nav className="navbar-center">
        <ul className="nav-links">
          <li className="active">Home</li>
          <li>About</li>
          <li>Residential</li>
          <li>Redevelopment</li>
          <li>Gallery</li>
          <li>Contact</li>
        </ul>
      </nav>

      <div className="navbar-right">
        <div className="phone-icon">☎</div>
      </div>
    </header>
  );
}





