import React from "react";
import { motion } from "framer-motion";

const certifications = [
  {
    title: "Cybersecurity Basics",
    badge: "https://cdn-icons-png.flaticon.com/512/1484/1484885.png",
  },
  {
    title: "Ethical Hacking",
    badge: "https://cdn-icons-png.flaticon.com/512/1484/1484887.png",
  },
  {
    title: "Cloud Security",
    badge: "https://cdn-icons-png.flaticon.com/512/1484/1484889.png",
  },
];

const CertificationSection = () => {
  return (
    <section className="py-16 bg-black text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-purple-400 mb-6">
          Earn Your Recognized Certifications
        </h2>
        <p className="text-gray-300 mb-12">
          Showcase your skills and boost your career with our verified digital
          badges and certificates.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {certifications.map((c, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-gray-800 p-6 rounded-xl shadow-lg border border-purple-500/30"
            >
              <img
                src={c.badge}
                alt={c.title}
                className="w-20 h-20 mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold text-purple-300">
                {c.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationSection;
