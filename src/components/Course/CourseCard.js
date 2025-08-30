import React from "react";
import { motion } from "framer-motion";

const CourseCard = ({ logo, title, description, price }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="p-6 bg-gray-800 rounded-xl border border-purple-500/30 shadow-lg transition-all"
    >
      <img
        src={logo}
        alt={title}
        className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4"
      />
      <h3 className="text-lg sm:text-xl font-semibold text-purple-300 mb-2">
        {title}
      </h3>
      <p className="text-gray-400 text-sm sm:text-base mb-4">{description}</p>
      <p className="text-cyan-400 font-bold text-lg">{price}</p>
      <button className="mt-4 w-full py-2 bg-gradient-to-r from-cyan-500 to-purple-500 text-black font-semibold rounded-lg hover:scale-105 transition-transform">
        Enroll Now
      </button>
    </motion.div>
  );
};

export default CourseCard;
