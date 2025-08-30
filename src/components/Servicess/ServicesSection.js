// src/components/ServicesSection.js
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const services = [
  {
    id: 1,
    title: "Threat Detection",
    description:
      "Stay ahead of cybercriminals with AI-powered threat detection that continuously monitors your systems for suspicious activity and vulnerabilities.",
  },
  {
    id: 2,
    title: "Data Protection",
    description:
      "Safeguard sensitive business and customer data with advanced encryption, secure backups, and compliance-driven security frameworks.",
  },
  {
    id: 3,
    title: "Network Security",
    description:
      "Defend your organization against intrusions, malware, and unauthorized access with firewalls, intrusion prevention systems, and zero-trust architecture.",
  },
];

const ServicesSection = () => {
  return (
    <section className="bg-black text-white py-16 px-6 md:px-20">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Cybersecurity <span className="text-indigo-400">Solutions</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            className="bg-gray-900 border border-gray-700 rounded-2xl shadow-lg p-6 flex flex-col justify-between hover:shadow-indigo-500/40 hover:-translate-y-2 transition-all duration-300"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold mb-4 text-indigo-400">
              {service.title}
            </h3>
            <p className="text-gray-300 flex-grow">{service.description}</p>

            {/* Centered button without arrow */}
            <div className="mt-6 flex justify-center">
              <Link
                to={`/services/${service.id}`}
                className="bg-indigo-500 text-white px-6 py-2 rounded-lg hover:bg-indigo-600 transition"
              >
                View More
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
