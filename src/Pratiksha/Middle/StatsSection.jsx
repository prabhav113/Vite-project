
import React from "react";
import "./StatsSection.css";
import img1 from "../../Assects/20+.png";
import img2 from "../../Assects/500+.jpg";
import img3 from "../../Assects/15+.jpg";
import img4 from "../../Assects/10+.jpg";

export default function StatsSection() {
  const stats = [
    { id: 1, img: img1, title: "20+", text: "Years of Experience" },
    { id: 2, img: img2, title: "500+", text: "Happy Families" },
    { id: 3, img: img3, title: "15+", text: "Completed Projects" },
    { id: 4, img: img4, title: "10+", text: "Ongoing Projects" },
  ];

  return (
    <section className="stats-strip">
      {stats.map((s) => (
        <div className="stat-block" key={s.id}>
          <img src={s.img} alt={s.text} />
          <div className="stat-info">
            <h2>{s.title}</h2>
            <p>{s.text}</p>
          </div>
        </div>
      ))}
    </section>
  );
}




