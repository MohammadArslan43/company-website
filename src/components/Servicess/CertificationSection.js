// src/components/CertificationSection.js
import React from "react";
import { motion } from "framer-motion";
import { Award, ShieldCheck, Star, Trophy } from "lucide-react";

const certifications = [
  {
    id: 1,
    title: "ISO 27001 Certified",
    desc: "International gold standard for information security management.",
    icon: <ShieldCheck className="w-12 h-12 text-indigo-400" />,
  },
  {
    id: 2,
    title: "Certified Ethical Hackers",
    desc: "Team of experts certified to think and act like hackers to safeguard systems.",
    icon: <Award className="w-12 h-12 text-indigo-400" />,
  },
  {
    id: 3,
    title: "SOC 2 Compliance",
    desc: "Rigorous auditing ensures strong controls for data privacy and security.",
    icon: <Star className="w-12 h-12 text-indigo-400" />,
  },
  {
    id: 4,
    title: "Global Recognition",
    desc: "Trusted by enterprises worldwide for industry-leading cybersecurity solutions.",
    icon: <Trophy className="w-12 h-12 text-indigo-400" />,
  },
];

const CertificationSection = () => {
  return (
    <section className="bg-black text-white py-20 px-6 md:px-20">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
        <span className="text-indigo-400">Certified in</span> Global Security Standards
      </h2>
      <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto">
        We hold globally recognized certifications that prove our commitment to
        delivering world-class cybersecurity with trust and transparency.
      </p>

      {/* Certifications Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {certifications.map((cert, i) => (
          <motion.div
            key={cert.id}
            className="bg-gray-900 border border-gray-700 rounded-2xl shadow-lg p-8 text-center relative overflow-hidden"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 15,
              delay: i * 0.2,
            }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.08 }}
          >
            {/* Glow Background */}
            <motion.div
              className="absolute inset-0 bg-indigo-500/10 blur-3xl rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            />

            {/* Icon */}
            <div className="flex justify-center mb-4 relative z-10">
              {cert.icon}
            </div>

            {/* Title */}
            <h3 className="text-lg font-semibold text-indigo-400 relative z-10 mb-2">
              {cert.title}
            </h3>

            {/* Description */}
            <p className="text-gray-300 text-sm relative z-10">{cert.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default CertificationSection;
