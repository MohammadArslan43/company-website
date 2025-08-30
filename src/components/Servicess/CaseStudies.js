// src/components/CaseStudies.js
import React from "react";
import { motion } from "framer-motion";

const cases = [
  {
    id: 1,
    title: "Banking Client",
    desc: "Prevented large-scale phishing attacks, saving over $2M in potential fraud losses.",
  },
  {
    id: 2,
    title: "Healthcare Client",
    desc: "Secured patient records from ransomware threats and ensured HIPAA compliance.",
  },
  {
    id: 3,
    title: "E-Commerce Client",
    desc: "Mitigated DDoS attacks, ensuring 99.9% uptime during peak holiday sales.",
  },
  {
    id: 4,
    title: "Educational Institution",
    desc: "Protected online learning platforms from data breaches and unauthorized access.",
  },
];

const CaseStudies = () => {
  return (
    <section className="bg-black text-white py-16 px-6 md:px-20">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Proven Security  <span className="text-indigo-400">OutComes</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {cases.map((c, i) => (
          <motion.div
            key={c.id}
            className="bg-black border border-gray-700 rounded-2xl shadow-lg p-6 hover:shadow-indigo-500/40 hover:-translate-y-2 transition-all duration-300"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold text-indigo-400 mb-3">
              {c.title}
            </h3>
            <p className="text-gray-300">{c.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default CaseStudies;
