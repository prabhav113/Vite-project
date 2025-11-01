import React from "react";
import "./HeroSection.css";
import buildingdreams from "../../Assects/buildingdreams.jpg";

export default function HeroSection() {
  return (
    <section className="hero">
      <img src={buildingdreams} alt="Building Dreams" className="hero-image" />
      <div className="hero-content">
        <h1>Building Dreams, Creating Communities in Pune</h1>
        <p>20+ Years Excellence | 500+ Happy Families</p>
        <button className="visit-btn">Schedule Visit</button>
      </div>
    </section>
  );
}


