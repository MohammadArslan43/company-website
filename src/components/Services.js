import React from "react";
import { motion } from "framer-motion";
import { Shield, Cloud, Lock, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom"; // ✅ for navigation

const services = [
  {
    id: 1,
    title: "Firewall Protection",
    desc: "Protect your network with advanced firewall solutions that block unauthorized access and threats.",
    icon: <Shield className="w-10 h-10 text-indigo-400" />,
    details:
      "Our Firewall Protection includes intrusion detection, packet filtering, and real-time threat monitoring to ensure maximum safety for your business.",
  },
  {
    id: 2,
    title: "Cloud Security",
    desc: "Secure your cloud infrastructure with multi-layered security controls and monitoring.",
    icon: <Cloud className="w-10 h-10 text-indigo-400" />,
    details:
      "We provide cloud access controls, identity management, and compliance solutions to safeguard your cloud assets.",
  },
  {
    id: 3,
    title: "Data Encryption",
    desc: "Keep your sensitive data safe with end-to-end encryption both at rest and in transit.",
    icon: <Lock className="w-10 h-10 text-indigo-400" />,
    details:
      "Our encryption solutions use AES-256 and SSL/TLS protocols to ensure that your critical data remains secure and private.",
  },
  {
    id: 4,
    title: "Ethical Hacking Services",
    desc: "Identify vulnerabilities and strengthen your defenses with professional ethical hacking services.",
    icon: <Zap className="w-10 h-10 text-indigo-400" />,
    details:
      "Our certified ethical hackers simulate real-world attacks to find security gaps and help you fix them before hackers do.",
  },
];

const directions = ["x:-60", "x:60", "y:-60", "y:60"];

const CyberServices = () => {
  const navigate = useNavigate();

  return (
    <section className="py-16 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12 leading-snug">
          Our <span className="text-indigo-400">Services</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {services.map((service, index) => {
            const direction = directions[index % directions.length];
            const initialProps = direction.startsWith("x")
              ? { x: parseInt(direction.split(":")[1]), opacity: 0, scale: 0.8 }
              : {
                  y: parseInt(direction.split(":")[1]),
                  opacity: 0,
                  scale: 0.8,
                };

            return (
              <motion.div
                key={service.id}
                initial={initialProps}
                whileInView={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.2,
                  type: "spring",
                  stiffness: 120,
                  damping: 12,
                }}
                onClick={() => navigate(`/services/${service.id}`)} // ✅ navigate to details page
                className="bg-gray-900 border border-gray-700 shadow-lg rounded-2xl p-6 sm:p-8 flex flex-col items-start hover:shadow-indigo-500/40 hover:-translate-y-2 transition-all duration-300 cursor-pointer"
              >
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-xl sm:text-2xl font-bold mb-2 text-indigo-400">
                  {service.title}
                </h3>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CyberServices;
