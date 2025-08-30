import React from "react";
import { motion } from "framer-motion";

const HeroCareers = () => {
  return (
    <section className="relative bg-gradient-to-r from-black via-gray-900 to-black text-white py-20 sm:py-24 md:py-28 text-center overflow-hidden">
      {/* Animated cyber glow */}
      <motion.div
        className="absolute inset-0 bg-indigo-500/10 blur-3xl"
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.2, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 max-w-3xl sm:max-w-4xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <motion.h1
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 sm:mb-6"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Work With Us. <span className="text-indigo-400">Grow With Us.</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          className="max-w-xl sm:max-w-2xl mx-auto text-gray-300 text-base sm:text-lg md:text-xl mb-6 sm:mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          We’re building the future of cybersecurity. Join our mission.
        </motion.p>

        {/* CTA Button */}
        <motion.a
          href="#career-section"
          className="inline-block px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold rounded-full shadow-lg transition-transform hover:scale-105 text-sm sm:text-base md:text-lg"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          Explore Opportunities
        </motion.a>
      </div>
    </section>
  );
};

export default HeroCareers;
