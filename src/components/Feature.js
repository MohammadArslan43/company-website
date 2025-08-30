import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Lock, Eye, Bug } from "lucide-react"; // cyber security icons

const features = [
  {
    id: 1,
    title: "Advanced Threat Protection",
    desc: "Defend against malware, phishing, and modern cyber attacks in real time.",
    icon: <ShieldCheck className="w-8 h-8 sm:w-10 sm:h-10 text-white" />,
  },
  {
    id: 2,
    title: "Data Privacy",
    desc: "Keep your sensitive data encrypted and safe from unauthorized access.",
    icon: <Lock className="w-8 h-8 sm:w-10 sm:h-10 text-white" />,
  },
  {
    id: 3,
    title: "24/7 Monitoring",
    desc: "Detect and respond to threats instantly with continuous monitoring.",
    icon: <Eye className="w-8 h-8 sm:w-10 sm:h-10 text-white" />,
  },
  {
    id: 4,
    title: "Vulnerability Scanning",
    desc: "Identify system weaknesses before attackers can exploit them.",
    icon: <Bug className="w-8 h-8 sm:w-10 sm:h-10 text-white" />,
  },
];

const FeatureCards = () => {
  return (
    <section className="py-12 sm:py-16 bg-black text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        {/* 🔹 Heading */}
        <h2 className="text-2xl sm:text-3xl font-bold mb-10 sm:mb-12">
          Cyber Security Features
        </h2>

        {/* 🔹 Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              className="bg-gray-900 border border-gray-700 shadow-lg rounded-xl p-6 flex flex-col items-center hover:shadow-indigo-500/30 hover:-translate-y-2 transition-all duration-300"
            >
              {/* Icon */}
              <div className="mb-4 bg-indigo-600 p-3 sm:p-4 rounded-full flex items-center justify-center">
                {feature.icon}
              </div>
              {/* Title */}
              <h3 className="text-lg sm:text-xl font-semibold mb-2">
                {feature.title}
              </h3>
              {/* Description */}
              <p className="text-gray-300 text-sm sm:text-base">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;
