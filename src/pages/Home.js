import React from "react";
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import FeatureCards from "../components/Feature";
import CyberStats from "../components/CyberStats";
import StatsCounter from "../components/StatsCounter";
import CyberServices from "../components/Services";
import WhyChooseUs from "../components/WhyChoose";
import Testimonials from "../components/Testinomial";
import MyTeams from "../components/MyTeams";
import FaqSection from "../components/FaqSection";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div>
      <Navbar />
      <Banner />
      <CyberServices />
      <FeatureCards />
      <CyberStats />
      <StatsCounter />
      <WhyChooseUs />
      <Testimonials />
      <MyTeams />
      <FaqSection />
      <Footer />
    </div>
  );
};

export default Home;
