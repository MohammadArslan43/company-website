import React from "react";
import { motion } from "framer-motion";

const OfficeLocations = () => {
  return (
    <section className="w-full py-20 px-6 sm:px-12 md:px-20 bg-black">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto text-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-purple-400 mb-6">
          Our Offices
        </h2>
        <p className="text-gray-300 mb-10">
          Visit any of our global offices or contact us directly.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gray-900 rounded-xl p-6 border border-purple-500/30 shadow-md">
            <h3 className="text-xl font-semibold text-purple-300">New Delhi</h3>
            <p className="text-gray-400 mt-2">123 Cyber Street, Delhi, India</p>
            <p className="text-gray-400 mt-1">Phone: +91 9876543210</p>
            <p className="text-gray-400 mt-1">Email: delhi@cybersecuretell.com</p>
          </div>
          <div className="bg-gray-900 rounded-xl p-6 border border-purple-500/30 shadow-md">
            <h3 className="text-xl font-semibold text-purple-300">London</h3>
            <p className="text-gray-400 mt-2">456 Security Ave, London, UK</p>
            <p className="text-gray-400 mt-1">Phone: +44 20 1234 5678</p>
            <p className="text-gray-400 mt-1">Email: london@cybersecuretell.com</p>
          </div>
        </div>

        <div className="w-full h-96 mt-10">
          <iframe
            title="Office Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.856297011424!2d-0.12775868459409147!3d51.50735077963506!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761b333f3f3f3f%3A0x2f3f3f3f3f3f3f!2sLondon%2C%20UK!5e0!3m2!1sen!2sin!4v1696300000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default OfficeLocations;
