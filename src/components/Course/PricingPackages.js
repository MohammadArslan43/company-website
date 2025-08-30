import React from "react";
import { motion } from "framer-motion";

const packages = [
  { title: "Basic Package", price: "$99", features: ["1 Course", "Access to Labs", "Community Support"] },
  { title: "Pro Package", price: "$149", features: ["3 Courses", "Live Projects", "Career Guidance"] },
  { title: "Premium Package", price: "$199", features: ["All Courses", "1-on-1 Mentorship", "Certification"] },
];

const PricingPackages = () => {
  return (
    <section className="py-16 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-purple-400 mb-6">
          Choose Your Learning Path
        </h2>
        <p className="text-gray-300 mb-12">
          Flexible pricing and packages to suit your learning needs and career goals.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {packages.map((p, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-gray-800 p-6 rounded-xl shadow-lg border border-purple-500/30"
            >
              <h3 className="text-xl font-semibold text-purple-300 mb-4">{p.title}</h3>
              <p className="text-2xl font-bold text-white mb-6">{p.price}</p>
              <ul className="text-gray-400 mb-4">
                {p.features.map((f, idx) => (
                  <li key={idx} className="mb-2">• {f}</li>
                ))}
              </ul>
              <button className="bg-purple-500 hover:bg-purple-600 py-2 px-4 rounded-xl font-semibold transition">
                Enroll Now
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingPackages;
