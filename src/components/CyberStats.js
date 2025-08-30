import React from "react";
import { motion } from "framer-motion";
import { Zap, Shield, Activity } from "lucide-react"; // cyber security related icons

const stats = [
  {
    id: 1,
    number: "6x Increase",
    title: "Growing Cyber Threats",
    desc: "Cyber attacks are expected to increase six-fold over the coming decade, driven by AI-powered hacking tools.",
    icon: <Zap className="w-10 h-10 text-indigo-400" />,
    link: "https://example.com/cyber-report",
    linkText: "Download Cyber Security Report",
  },
  {
    id: 2,
    number: "79%",
    title: "Network Vulnerabilities",
    desc: "79% of enterprise systems must reduce security loopholes and improve monitoring to withstand modern threats.",
    icon: <Activity className="w-10 h-10 text-indigo-400" />,
    link: "https://example.com/network-report",
    linkText: "Download Network Security Report",
  },
  {
    id: 3,
    number: "41%",
    title: "AI-enabled Defense",
    desc: "41% of IT leaders rely on AI-enabled predictive tools to detect and block cyber threats before they happen.",
    icon: <Shield className="w-10 h-10 text-indigo-400" />,
    link: "https://example.com/ai-defense",
    linkText: "Download AI Security Report",
  },
];

const CyberStats = () => {
  return (
    <section className="py-16 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12 leading-snug">
          Cyber Security <span className="text-indigo-400">Insights</span>
        </h2>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{
                opacity: 0,
                x: index % 2 === 0 ? -60 : 60, // alternate left & right
              }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                delay: index * 0.3,
                ease: "easeOut",
              }}
              className="bg-gray-900 border border-gray-700 shadow-lg rounded-2xl p-6 sm:p-8 flex flex-col items-start hover:shadow-indigo-500/40 hover:-translate-y-2 transition-all duration-300"
            >
              {/* Icon */}
              <div className="mb-4">{stat.icon}</div>

              {/* Number */}
              <h3 className="text-xl sm:text-2xl font-bold mb-2 text-indigo-400">
                {stat.number}
              </h3>

              {/* Title */}
              <h4 className="text-base sm:text-lg font-semibold mb-2">
                {stat.title}
              </h4>

              {/* Description */}
              <p className="text-gray-300 text-sm sm:text-base mb-4 leading-relaxed">
                {stat.desc}
              </p>

              {/* Link */}
              <a
                href={stat.link}
                className="text-indigo-400 text-sm sm:text-base font-medium hover:underline"
              >
                {stat.linkText} →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CyberStats;
