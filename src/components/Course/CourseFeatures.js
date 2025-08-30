import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Beaker, Users, Briefcase } from "lucide-react";

const features = [
  { icon: GraduationCap, title: "Hands-on Labs", desc: "Apply theory in practical scenarios." },
  { icon: Beaker, title: "Live Projects", desc: "Work on real-world cybersecurity challenges." },
  { icon: Users, title: "Community Support", desc: "Collaborate and learn with peers." },
  { icon: Briefcase, title: "Career Guidance", desc: "Get mentorship for your career growth." },
];

const CourseFeatures = () => {
  return (
    <section className="py-16 bg-black text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-purple-400 mb-6">
          Unlock Your Cybersecurity Potential
        </h2>
        <p className="text-gray-300 mb-12">
          Gain the skills and knowledge needed to thrive in the rapidly growing cybersecurity field.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.1 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-gray-800 p-6 rounded-xl shadow-lg border border-purple-500/30"
            >
              <f.icon className="w-12 h-12 mx-auto mb-4 text-purple-400" />
              <h3 className="text-lg font-semibold text-purple-300">{f.title}</h3>
              <p className="text-gray-400 mt-2">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CourseFeatures;
