import React from "react";
import "./WhyChooseUs.css";
import ontime from "../../Assects/on-time.jpg";
import premium from "../../Assects/premium.jpg";
import legal from "../../Assects/legal.jpg";
import sustainable from "../../Assects/sustainable.jpg";
import support from "../../Assects/247.jpg";

export default function WhyChooseUs() {
  const features = [
    { title: "On-Time Delivery", desc: "100% record of timely project handovers", image: ontime },
    { title: "Premium Quality", desc: "ISI certified materials & high-quality craftsmanship", image: premium },
    { title: "Transparent Pricing", desc: "No hidden costs, clear payment schedules", image: premium },
    { title: "Legal Compliance", desc: "RERA registered & all approvals ensured", image: legal },
    { title: "Sustainable Development", desc: "Eco-friendly & energy-efficient designs", image: sustainable },
    { title: "24/7 Support", desc: "Dedicated customer service for every client", image: support },
  ];

  return (
    <section className="why-section">
      <div className="why-header">
        <div className="why-left">Why Choose SK Fortune -</div>
        <div className="why-center"><div className="why-divider"></div><h2 className="why-title">Why 500+ Families Trust Us</h2></div>
      </div>

      <div className="why-grid">
        {features.map((f, i) => (
          <div className="why-card" key={i} style={{ backgroundImage: `url(${f.image})` }}>
            <div className="why-overlay"></div>
            <div className="why-text">
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}


