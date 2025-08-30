import React from "react";
import { motion } from "framer-motion";

const teamMembers = [
  {
    id: 1,
    name: "Sadique Riaz",
    designation: "CEO",
    image: "https://media.licdn.com/dms/image/v2/D5603AQG5vcoRfoVKHQ/profile-displayphoto-crop_800_800/B56ZfP1w.UHoAQ-/0/1751538668652?e=1759363200&v=beta&t=1OF1To796pLQty9KoZeN3UNLneW3fLCrMJElliys0XE",
  },
  {
    id: 2,
    name: "Minhajuddin",
    designation: "CTO",
    image: "https://media.licdn.com/dms/image/v2/D5603AQE6-XgwxWnWaA/profile-displayphoto-shrink_800_800/B56ZdT1kUEGQAc-/0/1749458241611?e=1759363200&v=beta&t=4mmLkEpVuSgnIVaG3zmBi6OxI2D_JUNTzVHk1UboRek",
  },
];

const MyTeams = () => {
  return (
    <section className="py-16 bg-black text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          Meet Our <span className="text-indigo-400">Team</span>
        </h2>

        {/* Team Members */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
                type: "spring",
                stiffness: 120,
              }}
              className="bg-gray-900 border border-gray-700 rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center cursor-pointer hover:shadow-indigo-500/40 hover:-translate-y-2 transition-all duration-300 w-72"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-32 h-32 rounded-full mb-4 border-4 border-indigo-400 object-cover"
              />
              <h3 className="text-xl font-bold text-indigo-400 mb-1">
                {member.name}
              </h3>
              <p className="text-gray-300 text-sm mb-4">{member.designation}</p>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-12 max-w-3xl mx-auto text-center text-gray-300 text-lg italic"
        >
          "Together, Sadique Riaz and Minhajuddin lead our cybersecurity team
          with cutting-edge expertise, proactive defense strategies, and a
          relentless commitment to safeguarding digital assets in an
          ever-evolving cyber world."
        </motion.div>
      </div>
    </section>
  );
};

export default MyTeams;
