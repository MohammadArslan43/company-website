// src/components/CTABanner.js
import React from "react";
import { motion } from "framer-motion";

const CTABanner = () => {
  return (
    <section className="relative bg-gradient-to-r from-black via-gray-900 to-black text-white py-20 px-6 md:px-20 overflow-hidden">
      {/* Glowing background animation */}
      <motion.div
        className="absolute inset-0 bg-indigo-500/20 blur-3xl"
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.2, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Heading */}
        <motion.h2
          className="text-3xl md:text-5xl font-extrabold mb-6"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Ready to{" "}
          <span className="text-indigo-400">Secure Your Business?</span>
        </motion.h2>

        {/* Subtext */}
        <motion.p
          className="text-gray-300 mb-8 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Partner with us to build a safe, resilient, and future-ready
          cybersecurity strategy tailored to your organization.
        </motion.p>

        {/* CTA Gradient Glow Button */}
        <motion.a
          href="#contact"
          className="relative inline-block px-10 py-4 font-semibold text-white rounded-full overflow-hidden group"
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          whileHover={{ scale: 1.05 }}
        >
          {/* Gradient Glow Background */}
          <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-500 group-hover:blur-lg group-hover:scale-110"></span>

          {/* Shiny sweep animation */}
          <span className="absolute inset-0 w-1/3 bg-white/30 skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-700 ease-in-out"></span>

          {/* Button Text */}
          <span className="relative z-10 flex items-center gap-2">
            🚀 Contact Us
          </span>
        </motion.a>
      </div>
    </section>
  );
};

export default CTABanner;
