import React from "react";
import { motion } from "framer-motion";

const perks = [
  {
    icon: "🚀",
    title: "Learning & Growth",
    color: "from-indigo-500 to-purple-600",
  },
  {
    icon: "🌍",
    title: "Global Exposure",
    color: "from-purple-500 to-pink-500",
  },
  { icon: "🧑‍🤝‍🧑", title: "Mentorship", color: "from-blue-500 to-indigo-600" },
  {
    icon: "🛡️",
    title: "Real Cybersecurity Projects",
    color: "from-green-500 to-teal-500",
  },
];

const PerksCareers = () => {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-16 bg-gray-950 text-center">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-12">
        Why <span className="text-indigo-400">Join CyberSecure?</span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 max-w-6xl mx-auto">
        {perks.map((perk, index) => (
          <motion.div
            key={index}
            className={`p-6 sm:p-8 rounded-2xl bg-gradient-to-br ${perk.color} text-white shadow-lg`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">{perk.icon}</div>
            <h3 className="text-lg sm:text-xl font-semibold">{perk.title}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PerksCareers;
