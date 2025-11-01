import React from "react";
import "./Middle.css";

import img1 from "../../../Assects/bilding dreams.jpg";
import img2 from "../../../Assects/20+.png";
import img3 from "../../../Assects/500+.jpg";
import img4 from "../../../Assects/15+.jpg";
import img5 from "../../../Assects/10+.jpg";
import img6 from "../../../Assects/fortune.jpg";
import img7 from "../../../Assects/smart.jpg";
import img8 from "../../../Assects/premium villas.jpg";
import img9 from "../../../Assects/on-time.jpg";
import img10 from "../../../Assects/premium.jpg";
import img11 from "../../../Assects/legal.jpg";
import img12 from "../../../Assects/sustainable.jpg";
import img13 from "../../../Assects/247.jpg";
import img14 from "../../../Assects/consultation.jpg";
import img15 from "../../../Assects/planning.jpg";
import img16 from "../../../Assects/construction.jpg";
import img17 from "../../../Assects/handover.jpg";

export default function Middle() {
  return (
    <section className="middle-section">

      {/* 🏠 HERO SECTION */}
      <div className="hero">
        <img src={img1} alt="Building" className="hero-image" />
        <div className="hero-text">
          <h1>Building Dreams, Creating Communities in Pune</h1>
          <p>20+ Years Excellence | 500+ Happy Families</p>
          <button className="visit-btn">Schedule Visit</button>
        </div>
      </div>

      {/* 📊 STATS SECTION */}
      <div className="stats">
        <div className="stat-card">
          <img src={img2} alt="Experience" />
          <h2>20+</h2>
          <p>Years Experience</p>
        </div>
        <div className="stat-card">
          <img src={img3} alt="Happy Families" />
          <h2>500+</h2>
          <p>Happy Families</p>
        </div>
        <div className="stat-card">
          <img src={img4} alt="Projects" />
          <h2>15+</h2>
          <p>Completed Projects</p>
        </div>
        <div className="stat-card">
          <img src={img5} alt="Ongoing" />
          <h2>10+</h2>
          <p>Ongoing Projects</p>
        </div>
      </div>

      {/* 🏗 FEATURED PROJECTS */}
      <div className="projects">
        <h3 className="section-title">Featured Projects -</h3>
        <div className="project-cards">
          <div className="project-card">
            <img src={img6} alt="Fortune Residency" />
            <h4>Fortune Residency</h4>
            <p>Baner | 2/3 BHK</p>
            <p>₹75L - 1.2Cr</p>
            <a href="#">(View details)</a>
          </div>
          <div className="project-card">
            <img src={img7} alt="Smart Redevelopment" />
            <h4>Smart Redevelopment</h4>
            <p>Kothrud | 1/2 BHK</p>
            <p>₹50L - 85L</p>
            <a href="#">(View details)</a>
          </div>
          <div className="project-card">
            <img src={img8} alt="Premium Villas" />
            <h4>Premium Villas</h4>
            <p>Wakad | 3/4 BHK</p>
            <p>₹1.5Cr - 2.5Cr</p>
            <a href="#">(View details)</a>
          </div>
        </div>
        <button className="view-btn">View All Projects</button>
      </div>

      {/* 💎 TRUST SECTION */}
      <div className="trust-section">
        <h3 className="section-title">Why Choose SK Fortune -</h3>
        <div className="trust-grid">
          <div className="trust-card">
            <div className="trust-card-bg" style={{ backgroundImage: `url(${img9})` }}></div>
            <div className="trust-card-content">
              <h4>On-Time Delivery</h4>
              <p>100% track record of delivering projects on schedule</p>
            </div>
          </div>

          <div className="trust-card">
            <div className="trust-card-bg" style={{ backgroundImage: `url(${img10})` }}></div>
            <div className="trust-card-content">
              <h4>Premium Quality</h4>
              <p>ISI certified materials and international standards</p>
            </div>
          </div>

          <div className="trust-card">
            <div className="trust-card-bg" style={{ backgroundImage: `url(${img11})` }}></div>
            <div className="trust-card-content">
              <h4>Legal Compliance</h4>
              <p>All approvals, RERA registered projects</p>
            </div>
          </div>

          <div className="trust-card">
            <div className="trust-card-bg" style={{ backgroundImage: `url(${img12})` }}></div>
            <div className="trust-card-content">
              <h4>Sustainable Development</h4>
              <p>Eco-friendly construction practices</p>
            </div>
          </div>

          <div className="trust-card">
            <div className="trust-card-bg" style={{ backgroundImage: `url(${img13})` }}></div>
            <div className="trust-card-content">
              <h4>24/7 Support</h4>
              <p>Dedicated customer relationship management</p>
            </div>
          </div>
        </div>
      </div>

      {/* 🧱 IMAGE DATA SECTION */}
      <div className="image-data-section">
        <div className="image-data-row">
          <div className="image-data-card">
            <img src={img14} alt="Consultation" />
            <h4>CONSULTATION</h4>
            <p>Free consultation & site visit</p>
          </div>

          <div className="image-data-card">
            <img src={img15} alt="Planning" />
            <h4>PLANNING</h4>
            <p>Customized plans & approvals</p>
          </div>

          <div className="image-data-card">
            <img src={img16} alt="Construction" />
            <h4>CONSTRUCTION</h4>
            <p>Quality construction & updates</p>
          </div>

          <div className="image-data-card">
            <img src={img17} alt="Handover" />
            <h4>HANDOVER</h4>
            <p>On-time delivery & support</p>
          </div>
        </div>
      </div>

    </section>
  );
}



