import React from "react";
import "./Footer.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer>
      {/* Top Section */}
      <div className="footer-top">
        <div className="footer-top-left">
          <h3>Ready to Find Your Dream Home?</h3>
          <p>Get personalized property recommendations based on your budget and preferences</p>
        </div>
        <div className="footer-top-right">
          <p>
            📅 <a href="#">Schedule Free Consultation</a> &nbsp;|&nbsp;
            📄 <a href="#">Download Brochure</a>
          </p>
          <p>
            📞 +91-XXXXX-XXXXX &nbsp;&nbsp;|&nbsp;&nbsp;
            📧 info@fortunedeveloper.in
          </p>
        </div>
      </div>

      {/* Main Footer */}
      <div className="footer-main">
        <div className="footer-column">
          <h4>SK Fortune Group</h4>
          <p>Building dreams for 20+ years in Pune</p>
          <p>RERA: P5210XXXXXXX</p>
        </div>

        <div className="footer-column">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Projects</a></li>
            <li><a href="#">Gallery</a></li>
            <li><a href="#">Careers</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Services</h4>
          <ul>
            <li><a href="#">Residential Projects</a></li>
            <li><a href="#">Redevelopment</a></li>
            <li><a href="#">Interior Design</a></li>
            <li><a href="#">Property Management</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Contact Info</h4>
          <p><FaMapMarkerAlt /> Pune, Maharashtra</p>
          <p><FaPhoneAlt /> +91-XXXXX-XXXXX</p>
          <p><FaEnvelope /> info@fortunedeveloper.in</p>
          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}


