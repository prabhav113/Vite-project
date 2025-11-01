
import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer>
      <div className="cta-section">
        <div className="cta-left">
          <h2>Ready to Find Your Dream Home?</h2>
          <p>Get personalized property recommendations based on your budget and preferences</p>
        </div>

        <div className="cta-divider"></div>

        <div className="cta-right">
          <div className="cta-buttons">
            <span className="cta-item">📅 Schedule Free Consultation</span>
            <span className="cta-item">📥 Download Brochure</span>
          </div>
          <div className="cta-contact">
            <p>📞 +91-XXXXX-XXXXX</p>
            <p>✉️ info@fortuedeveloper.in</p>
          </div>
        </div>
      </div>

      <div className="footer-main">
        <div className="footer-column">
          <h3>SK Fortune Group</h3>
          <p>Building dreams for 20+ years in Pune</p>
          <p className="rera">RERA: P52100XXXXXXX</p>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-column">
          <h4>Quick Links</h4>
          <ul>
            <li>About Us</li>
            <li>Projects</li>
            <li>Gallery</li>
            <li>Careers</li>
          </ul>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-column">
          <h4>Services</h4>
          <ul>
            <li>Residential Projects</li>
            <li>Redevelopment</li>
            <li>Interior Design</li>
            <li>Property Management</li>
          </ul>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-column">
          <h4>Contact Info</h4>
          <p>Pune, Maharashtra</p>
          <p>📞 +91-XXXXX-XXXXX</p>
          <p>✉️ info@fortuedeveloper.in</p>
        </div>
      </div>

      <div style={{ background: "#090909", color: "#bfbfbf", textAlign: "center", padding: "12px 0" }}>
        © {new Date().getFullYear()} SK Fortune Group. All Rights Reserved.
      </div>
    </footer>
  );
}



