// src/components/Industries.js
import React from "react";
import { motion } from "framer-motion";
import { HeartPulse, Landmark, GraduationCap, ShoppingBag } from "lucide-react";

const industries = [
  {
    id: 1,
    icon: <HeartPulse className="w-12 h-12 text-indigo-400" />,
    title: "Healthcare",
    desc: "Protecting patient data and ensuring HIPAA compliance.",
  },
  {
    id: 2,
    icon: <Landmark className="w-12 h-12 text-indigo-400" />,
    title: "Finance",
    desc: "Preventing fraud, securing transactions, ensuring compliance.",
  },
  {
    id: 3,
    icon: <GraduationCap className="w-12 h-12 text-indigo-400" />,
    title: "Education",
    desc: "Safeguarding student data and learning platforms.",
  },
  {
    id: 4,
    icon: <ShoppingBag className="w-12 h-12 text-indigo-400" />,
    title: "E-Commerce",
    desc: "Protecting payments & customer information.",
  },
];

const Industries = () => {
  return (
    <section className="bg-black text-white py-16 px-6 md:px-20">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Industries <span className="text-indigo-400">We Serve</span>
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {industries.map((item, i) => (
          <motion.div
            key={item.id}
            className="bg-gray-900 border border-gray-700 rounded-2xl shadow-lg p-6 hover:shadow-indigo-500/40 transition"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-center mb-4">{item.icon}</div>
            <h3 className="text-xl font-semibold text-indigo-400 mb-2">{item.title}</h3>
            <p className="text-gray-300">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Industries;
