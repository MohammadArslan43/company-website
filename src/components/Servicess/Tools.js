// src/components/ToolsSection.js
import React from "react";
import { motion } from "framer-motion";
import { Lock, Globe, Shield, Zap, Cpu, Cloud } from "lucide-react";

const tools = [
  {
    id: 1,
    name: "Advanced Firewalls",
    desc: "Next-gen firewalls that block unauthorized access and prevent cyber intrusions.",
    icon: <Shield className="w-10 h-10 text-indigo-400" />,
  },
  {
    id: 2,
    name: "Encryption",
    desc: "Robust data encryption to protect sensitive information in storage and transit.",
    icon: <Lock className="w-10 h-10 text-indigo-400" />,
  },
  {
    id: 3,
    name: "AI Threat Detection",
    desc: "AI-powered systems to detect, analyze, and respond to threats instantly.",
    icon: <Cpu className="w-10 h-10 text-indigo-400" />,
  },
  {
    id: 4,
    name: "Cloud Security",
    desc: "Protecting multi-cloud environments with compliance and monitoring solutions.",
    icon: <Cloud className="w-10 h-10 text-indigo-400" />,
  },
  {
    id: 5,
    name: "DDoS Protection",
    desc: "Safeguards your servers from distributed denial-of-service (DDoS) attacks.",
    icon: <Zap className="w-10 h-10 text-indigo-400" />,
  },
  {
    id: 6,
    name: "Global Monitoring",
    desc: "24/7 worldwide monitoring to ensure proactive defense against cyber threats.",
    icon: <Globe className="w-10 h-10 text-indigo-400" />,
  },
];

const ToolsSection = () => {
  return (
    <section className="bg-black text-white py-16 px-6 md:px-20">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
        Our Powerful <span className="text-indigo-400">Cybersecurity Tools</span>
      </h2>
      <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
        We use cutting-edge technologies to provide unmatched protection for your business.
      </p>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {tools.map((tool, i) => (
          <motion.div
            key={tool.id}
            className="bg-gray-900 border border-gray-700 rounded-2xl shadow-lg p-6 cursor-pointer"
            initial={{ opacity: 0, rotateY: 90, scale: 0.8 }}
            whileInView={{ opacity: 1, rotateY: 0, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: i * 0.2,
              type: "spring",
              stiffness: 80,
            }}
            viewport={{ once: true }}
            whileHover={{ rotateX: 8, rotateY: -8, scale: 1.05 }}
          >
            {/* Icon */}
            <div className="flex justify-center mb-4">{tool.icon}</div>

            {/* Title */}
            <h3 className="text-lg font-semibold text-indigo-400 text-center mb-2">
              {tool.name}
            </h3>

            {/* Description */}
            <p className="text-gray-300 text-sm text-center">{tool.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ToolsSection;
