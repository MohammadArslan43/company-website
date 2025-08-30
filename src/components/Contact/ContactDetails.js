import React from "react";
import { motion } from "framer-motion";

const ContactDetails = () => {
  return (
    <section className="w-full py-20 bg-black text-white px-6 sm:px-12 md:px-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-purple-400 mb-10 text-center">
          Get in Touch
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-purple-300">Email</h3>
              <p className="text-gray-300">contact@cybersecuretell.com</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-purple-300">Phone</h3>
              <p className="text-gray-300">+91 98765 43210</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-purple-300">Social</h3>
              <p className="text-gray-300">LinkedIn | Twitter | Facebook</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-purple-300">Support Hours</h3>
              <p className="text-gray-300">Mon-Fri: 9AM - 6PM IST</p>
            </div>
          </div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gray-800 rounded-xl p-6 space-y-4 border border-purple-500/30 shadow-lg hover:shadow-purple-500/50 transition"
          >
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-md bg-gray-900 text-white border border-gray-700 focus:border-purple-400 outline-none"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 rounded-md bg-gray-900 text-white border border-gray-700 focus:border-purple-400 outline-none"
            />
            <textarea
              placeholder="Your Message"
              className="w-full p-3 rounded-md bg-gray-900 text-white border border-gray-700 focus:border-purple-400 outline-none"
              rows="5"
            ></textarea>
            <button className="w-full py-3 bg-purple-400 text-black font-semibold rounded-md hover:bg-purple-500 transition">
              Send Message
            </button>
          </motion.form>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactDetails;
