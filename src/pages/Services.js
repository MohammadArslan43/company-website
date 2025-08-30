import React from "react";
import Navbar from "../components/Navbar";
import CyberServices from "../components/Services";
import ServicesSection from "../components/Servicess/ServicesSection";
import Industries from "../components/Servicess/Industries";
import CaseStudies from "../components/Servicess/CaseStudies";
import ProcessSection from "../components/Servicess/ProcessSection";
import ToolsSection from "../components/Servicess/Tools";
import CertificationSection from "../components/Servicess/CertificationSection";
import CTABanner from "../components/Servicess/CTABanner";
import Footer from "../components/Footer";

const Services = () => {
  return (
    <div>
      <Navbar />
      <CyberServices />
      <ServicesSection />
      <Industries />
      <CaseStudies />
      <ProcessSection />
      <ToolsSection />
      <CertificationSection />
      <CTABanner />
      <Footer />
    </div>
  );
};

export default Services;
