import React from "react";
import { motion } from "framer-motion";
import { Users, Lightbulb, Globe, PartyPopper } from "lucide-react";

const culture = [
  { icon: Users, title: "Teamwork", desc: "We believe in collaboration." },
  { icon: Lightbulb, title: "Innovation", desc: "Always pushing boundaries." },
  { icon: Globe, title: "Diversity", desc: "Global team & inclusivity." },
  { icon: PartyPopper, title: "Fun", desc: "Hackathons, games & events." },
];

const OurCulture = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-black text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold mb-10 sm:mb-12 text-purple-400">
          Our Vibrant Work Culture That Inspires
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {culture.map((c, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-5 sm:p-6 bg-gray-800 rounded-xl border border-purple-500/30 transition-transform"
            >
              <c.icon className="w-10 sm:w-12 h-10 sm:h-12 mx-auto mb-3 sm:mb-4 text-purple-400" />
              <h3 className="text-lg sm:text-xl font-semibold text-purple-300">{c.title}</h3>
              <p className="text-gray-400 mt-2 text-sm sm:text-base">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurCulture;
