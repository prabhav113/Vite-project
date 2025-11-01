
import React from "react";
import "./FeaturedProjects.css";
import fortune from "../../Assects/fortune.jpg";
import smart from "../../Assects/smart.jpg";
import villas from "../../Assects/premium villas.jpg";

export default function FeaturedProjects() {
  const projects = [
    { name: "Fortune Residency", location: "Baner | 2/3 BHK", price: "₹75L - 1.2Cr", image: fortune },
    { name: "Smart Redevelopment", location: "Kothrud | 1/2 BHK", price: "₹50L - 85L", image: smart },
    { name: "Premium Villas", location: "Wakad | 3/4 BHK", price: "₹1.5Cr - 2.5Cr", image: villas },
  ];

  return (
    <section className="featured-section">
      <div className="featured-header">
        <div className="featured-left"><span>Featured Projects -</span></div>
        <div className="featured-center"><span className="main-title">Our Premium Projects</span></div>
      </div>

      <div className="featured-container">
        {projects.map((p, i) => (
          <div className="project-card" key={i}>
            <div className="project-image" style={{ backgroundImage: `url(${p.image})` }}></div>
            <div className="project-info">
              <h3>{p.name}</h3>
              <p className="location">{p.location}</p>
              <p className="price">{p.price}</p>
              <p className="details">(View details)</p>
            </div>
          </div>
        ))}
      </div>

      <div className="view-all"><button>View All Projects</button></div>
    </section>
  );
}
