
import React from "react";
import "./Testimonials.css";
import rajesh from "../../Assects/rajesh.jpg";
import priya from "../../Assects/priya.jpg";
import amit from "../../Assects/amit.jpg";

export default function Testimonials() {
  const testimonials = [
    { image: rajesh, quote: "Exceptional quality and timely delivery. Highly recommended!", name: "Rajesh Sharma, Baner" },
    { image: priya, quote: "Professional team, transparent process, dream home delivered!", name: "Priya Patil, Wakad" },
    { image: amit, quote: "Best investment decision. Quality construction and great location.", name: "Amit Joshi, Kothrud" },
  ];

  return (
    <section className="testimonials-section">
      <div className="testimonials-header">
        <h2>Testimonials</h2>
        <p>What our happy customers say about SK Fortune Group</p>
      </div>

      <div className="testimonials-row">
        {testimonials.map((t, i) => (
          <div className="testimonial-card" key={i}>
            <img src={t.image} alt={t.name} />
            <div className="testimonial-content">
              <p className="quote">"{t.quote}"</p>
              <p className="name">- {t.name}</p>
              <div className="stars">★★★★★</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

