import React from "react";
import { motion } from "framer-motion";
import { Headphones, Cpu, Shield, Users, Zap, Lock } from "lucide-react"; // added Lock icon for 6th

const benefits = [
  {
    id: 1,
    title: "24/7 Support",
    desc: "Round-the-clock support to ensure your systems are secure at all times.",
    icon: <Headphones className="w-10 h-10 text-indigo-400" />,
  },
  {
    id: 2,
    title: "AI-driven Monitoring",
    desc: "Continuous monitoring with AI-powered tools to detect threats proactively.",
    icon: <Cpu className="w-10 h-10 text-indigo-400" />,
  },
  {
    id: 3,
    title: "Proactive Defense",
    desc: "Prevent attacks before they happen with predictive security measures.",
    icon: <Shield className="w-10 h-10 text-indigo-400" />,
  },
  {
    id: 4,
    title: "Expert Team",
    desc: "Skilled cybersecurity professionals ready to protect your digital assets.",
    icon: <Users className="w-10 h-10 text-indigo-400" />,
  },
  {
    id: 5,
    title: "Rapid Incident Response",
    desc: "Quick reaction to any security breach to minimize impact and downtime.",
    icon: <Zap className="w-10 h-10 text-indigo-400" />,
  },
  {
    id: 6,
    title: "Data Protection",
    desc: "Robust encryption and backup strategies to keep your sensitive data safe.",
    icon: <Lock className="w-10 h-10 text-indigo-400" />,
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-16 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12 leading-snug">
          Why <span className="text-indigo-400">Choose Us?</span>
        </h2>

        {/* Benefits Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 0px 25px rgba(99,102,241,0.6)",
              }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                type: "spring",
                stiffness: 120,
              }}
              className="bg-gray-900 border border-gray-700 rounded-2xl p-6 sm:p-8 flex flex-col items-start cursor-pointer hover:bg-gray-800 transition-all duration-300"
            >
              {/* Icon */}
              <div className="mb-4">{benefit.icon}</div>

              {/* Title */}
              <h3 className="text-xl sm:text-2xl font-bold mb-2 text-indigo-400">
                {benefit.title}
              </h3>

              {/* Description */}
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                {benefit.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
