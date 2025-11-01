

import React from "react";
import HeroSection from "./HeroSection.jsx";
import StatsSection from "./StatsSection.jsx";
import FeaturedProjects from "./FeaturedProjects.jsx";
import WhyChooseUs from "./WhyChooseUs.jsx";
import OurProcess from "./OurProcess.jsx";
import Testimonials from "./Testimonials.jsx";
import "./Middle.css";

export default function Middle() {
  return (
    <main className="middle-section">
      <HeroSection />
      <StatsSection />
      <FeaturedProjects />
      <WhyChooseUs />
      <OurProcess />
      <Testimonials />
    </main>
  );
}


