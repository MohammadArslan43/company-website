// src/components/Course/EnrollmentCTA.js
import React from "react";
import { motion } from "framer-motion";

const EnrollmentCTA = () => {
  return (
    <section className="py-16 bg-black text-white px-6 sm:px-8 md:px-12 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto bg-gray-800/60 border border-purple-500 rounded-2xl p-8 shadow-lg"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-purple-400 mb-6">
          Ready to Boost Your Cybersecurity Skills?
        </h2>
        <p className="text-gray-300 mb-6">
          Enroll today and start learning from industry experts with hands-on projects and real-world labs.
        </p>
        <button className="bg-gradient-to-r from-purple-500 to-indigo-500 py-3 px-6 rounded-xl font-semibold text-white hover:scale-105 transition-transform">
          Enroll Now
        </button>
      </motion.div>
    </section>
  );
};

export default EnrollmentCTA;
