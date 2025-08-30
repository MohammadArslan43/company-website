import React from "react";
import { motion } from "framer-motion";

const instructors = [
  {
    name: "Sadique Riaz",
    role: "PhD Scholar",
    img: "https://media.licdn.com/dms/image/v2/D5603AQG5vcoRfoVKHQ/profile-displayphoto-crop_800_800/B56ZfP1w.UHoAQ-/0/1751538668652?e=1759363200&v=beta&t=1OF1To796pLQty9KoZeN3UNLneW3fLCrMJElliys0XE",
  },
  {
    name: "Minhaj Uddin",
    role: "PhD Scholar",
    img: "https://media.licdn.com/dms/image/v2/D5603AQE6-XgwxWnWaA/profile-displayphoto-shrink_800_800/B56ZdT1kUEGQAc-/0/1749458241611?e=1759363200&v=beta&t=4mmLkEpVuSgnIVaG3zmBi6OxI2D_JUNTzVHk1UboRek",
  },
];

const InstructorProfiles = () => {
  return (
    <section className="py-16 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-purple-400 mb-6">
          Meet Our Expert Instructors
        </h2>
        <p className="text-gray-300 mb-12">
          Learn from world-class scholars and industry experts who guide you every step of the way.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {instructors.map((inst, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-gray-800 p-6 rounded-xl shadow-lg"
            >
              <img
                src={inst.img}
                alt={inst.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 border-2 border-purple-400"
              />
              <h3 className="text-xl font-semibold text-purple-300">{inst.name}</h3>
              <p className="text-gray-400">{inst.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstructorProfiles;
