import React from "react";
import "./OurProcess.css";
import consultation from "../../Assects/consultation.jpg";
import planning from "../../Assects/planning.jpg";
import construction from "../../Assects/construction.jpg";
import handover from "../../Assects/handover.jpg";

export default function OurProcess() {
  const steps = [
    { title: "CONSULTATION", desc: "Free consultation & site visit", image: consultation },
    { title: "PLANNING", desc: "Customized plans & approvals", image: planning },
    { title: "CONSTRUCTION", desc: "Quality construction & regular updates", image: construction },
    { title: "HANDOVER", desc: "On-time delivery & post-delivery support", image: handover },
  ];

  return (
    <section className="process-section">
      <div className="process-header">
        <div className="process-left">OUR PROCESS (How We Work) -</div>
        <div className="process-center"><div className="divider"></div><span className="process-right">Your Journey to Dream Home</span></div>
      </div>

      <div className="process-container">
        {steps.map((s, i) => (
          <div className="process-card" key={i}>
            <div className="process-img" style={{ backgroundImage: `url(${s.image})` }}></div>
            <div className="process-text">
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="underline"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

