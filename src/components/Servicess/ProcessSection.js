// src/components/ProcessSection.js
import React from "react";
import { motion } from "framer-motion";
import { Search, ClipboardList, ShieldCheck, BarChart3 } from "lucide-react";

const steps = [
  {
    id: 1,
    title: "Risk Assessment",
    desc: "We identify vulnerabilities, analyze threats, and evaluate risks tailored to your industry.",
    icon: <Search className="w-10 h-10 text-indigo-400" />,
    animation: { hidden: { opacity: 0, x: -60 }, visible: { opacity: 1, x: 0 } },
  },
  {
    id: 2,
    title: "Strategy Planning",
    desc: "A step-by-step security roadmap is crafted with policies, tools, and compliance in mind.",
    icon: <ClipboardList className="w-10 h-10 text-indigo-400" />,
    animation: { hidden: { opacity: 0, y: 60 }, visible: { opacity: 1, y: 0 } },
  },
  {
    id: 3,
    title: "Implementation",
    desc: "Deployment of advanced security solutions, including firewalls, encryption, and monitoring.",
    icon: <ShieldCheck className="w-10 h-10 text-indigo-400" />,
    animation: { hidden: { opacity: 0, y: -60 }, visible: { opacity: 1, y: 0 } },
  },
  {
    id: 4,
    title: "Continuous Monitoring",
    desc: "We track, detect, and respond to evolving threats 24/7 to ensure maximum protection.",
    icon: <BarChart3 className="w-10 h-10 text-indigo-400" />,
    animation: { hidden: { opacity: 0, x: 60 }, visible: { opacity: 1, x: 0 } },
  },
];

const ProcessSection = () => {
  return (
    <section className="bg-black text-white py-16 px-6 md:px-20">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
        Our Proven <span className="text-indigo-400">4-Step Security Process</span>
      </h2>
      <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
        A structured, reliable approach to safeguard your business from cyber threats.
      </p>

      {/* Steps Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, i) => (
          <motion.div
            key={step.id}
            className="bg-gray-900 border border-gray-700 rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-indigo-500/40 hover:-translate-y-2 transition-all duration-300"
            initial="hidden"
            whileInView="visible"
            variants={step.animation}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            viewport={{ once: true }}
          >
            {/* Icon */}
            <div className="mb-4">{step.icon}</div>

            {/* Title */}
            <h3 className="text-lg font-semibold text-indigo-400 mb-2">
              {step.title}
            </h3>

            {/* Description */}
            <p className="text-gray-300 text-sm">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProcessSection;
