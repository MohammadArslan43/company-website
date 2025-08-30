import React from "react";
import { motion } from "framer-motion";

const CareerForm = () => {
  return (
    <motion.div
      className="mt-12 sm:mt-16 bg-gray-800/60 border border-gray-700 rounded-2xl p-6 sm:p-8 shadow-lg"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <h3 className="text-xl sm:text-2xl font-semibold text-indigo-400 mb-4 sm:mb-6 text-center">
        Apply for Internship
      </h3>
      <form className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <input
          type="text"
          placeholder="Your Name*"
          className="p-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-indigo-500 focus:ring focus:ring-indigo-500/30 outline-none"
        />
        <input
          type="email"
          placeholder="Your Email*"
          className="p-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-indigo-500 focus:ring focus:ring-indigo-500/30 outline-none"
        />
        <input
          type="text"
          placeholder="College / University"
          className="p-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-indigo-500 focus:ring focus:ring-indigo-500/30 outline-none col-span-1 md:col-span-2"
        />
        <select className="p-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-indigo-500 outline-none">
          <option>Select Location</option>
          <option>Noida</option>
          <option>Gurgaon</option>
          <option>Delhi</option>
        </select>
        <select className="p-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-indigo-500 outline-none">
          <option>Select Year</option>
          <option>2nd Year</option>
          <option>3rd Year</option>
          <option>Final Year</option>
        </select>
        <select className="p-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-indigo-500 outline-none col-span-1 md:col-span-2">
          <option>Select Position</option>
          <option>Intern</option>
          <option>Research Assistant</option>
        </select>
        <input
          type="file"
          className="col-span-1 md:col-span-2 text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-500 file:text-white hover:file:bg-indigo-600"
        />
        <button
          type="submit"
          className="col-span-1 md:col-span-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-2 sm:py-3 rounded-xl font-semibold hover:scale-105 transition-transform"
        >
          Submit Application
        </button>
      </form>
    </motion.div>
  );
};

export default CareerForm;
