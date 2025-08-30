import React from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Ayesha Khan",
    role: "Cybersecurity Intern",
    text: "Amazing mentorship and real-world exposure. Learned more in 1 month than in a semester!",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Rohan Sharma",
    role: "Security Analyst",
    text: "The culture here is collaborative and innovative. Feels like family!",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Sophia Lee",
    role: "Full-Stack Engineer",
    text: "Love the global projects and the chance to work on impactful cybersecurity challenges.",
    img: "https://randomuser.me/api/portraits/women/68.jpg",
  },
];

const Testimonials = () => {
  return (
    <section className="py-12 sm:py-16 bg-black text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-12 text-purple-400">
          Employee Testimonials
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="p-4 sm:p-6 bg-gray-900 rounded-xl shadow-md border border-purple-500/30 transition-all"
            >
              <img
                src={t.img}
                alt={t.name}
                className="w-16 sm:w-20 h-16 sm:h-20 rounded-full mx-auto mb-3 sm:mb-4 border-2 border-purple-400"
              />
              <h3 className="text-lg sm:text-xl font-semibold">{t.name}</h3>
              <p className="text-sm sm:text-base text-purple-300">{t.role}</p>
              <p className="mt-3 sm:mt-4 text-gray-300 text-sm sm:text-base">{t.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
