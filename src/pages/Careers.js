import React from "react";
import Navbar from "../components/Navbar";
import HeroCareers from "../components/Careers/HeroCareers";
import PerksCareers from "../components/Careers/PerksCareers";
import OpenPositions from "../components/Careers/OpenPositions";
import CareerSection from "../components/Careers/CareerSection";
import Testimonials from "../components/Careers/Testimonials";
import HiringProcess from "../components/Careers/HiringProcess";
import Footer from "../components/Footer";
import OurCulture from "../components/Careers/OurCulture";

const Careers = () => {
  return (
    <div className="bg-black text-white">
      {/* 1. Navbar */}
      <Navbar />

      {/* 2. Hero Banner */}
      <HeroCareers />

      {/* 3. Why Join Us */}
      <PerksCareers />

      {/* 4. Open Job Listings */}
      <OpenPositions />

      {/* 5. Internship / Details Accordion */}
      <div id="career-section">
        <CareerSection />
      </div>

      {/* 6. Employee Testimonials */}
      <Testimonials />

      {/* 7. Our Culture */}
      <OurCulture />

      {/* 8. Hiring Process */}
      <HiringProcess />

      {/* 9. Footer */}
      <Footer />
    </div>
  );
};

export default Careers;
