import React from "react";
import { motion } from "framer-motion";
import CareerAccordion from "./CareerAccordion";
import CareerForm from "./CareerForm";

const CareerSection = () => {
  return (
    <section className="relative bg-gradient-to-r from-black via-gray-900 to-black text-white py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-16">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <motion.h2
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-4 sm:mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Careers at <span className="text-indigo-400">CyberSecure</span>
        </motion.h2>

        <p className="text-center text-gray-300 mb-8 sm:mb-12 text-sm sm:text-base md:text-lg max-w-3xl mx-auto">
          Join a refreshing work environment that nurtures excellence while shaping you into a skilled professional.
        </p>

        {/* Accordion */}
        <CareerAccordion />

        {/* Application Form */}
        <CareerForm />
      </div>
    </section>
  );
};

export default CareerSection;
