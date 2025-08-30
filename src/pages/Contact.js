import React from "react";
import Navbar from "../components/Navbar";
import AboutCompany from "../components/Contact/AboutCompany";
import OfficeLocations from "../components/Contact/OfficeLocations";
import ContactDetails from "../components/Contact/ContactDetails";
import Founders from "../components/Contact/Founders";
import Footer from "../components/Footer";

const Contact = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      <Navbar />

      <AboutCompany />

      <Founders />

      <OfficeLocations />

      <ContactDetails />
      <Footer />
    </div>
  );
};

export default Contact;
