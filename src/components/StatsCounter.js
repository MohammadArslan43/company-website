import React from "react";
import CountUp from "react-countup";
import { motion } from "framer-motion";

const stats = [
  { id: 1, value: 12000, label: "Devices Secured" },
  { id: 2, value: 500000, label: "Threats Blocked" },
  { id: 3, value: 300, label: "Organizations Protected" },
  { id: 4, value: 1500, label: "Security Policies Enforced" },
];

const StatsCounter = () => {
  return (
    <section className="bg-black py-12 sm:py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        
        {/* 🔹 Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-2xl sm:text-3xl lg:text-5xl font-bold text-white mb-10 sm:mb-12"
        >
          Defending the <span className="text-cyan-400">Digital World</span>
        </motion.h2>

        {/* 🔹 Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-[#111827] p-6 sm:p-8 rounded-2xl shadow-md border border-[#1f2937] hover:shadow-cyan-500/20 transition-all"
            >
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
                <CountUp end={stat.value} duration={3} separator="," />+
              </h3>
              <p className="text-gray-400 mt-2 sm:mt-3 text-base sm:text-lg font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;
