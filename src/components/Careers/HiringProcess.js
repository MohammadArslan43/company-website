import React from "react";
import { motion } from "framer-motion";
import {
  FileText,
  CheckCircle,
  Video,
  BadgeCheck,
  UserPlus,
} from "lucide-react";

const steps = [
  { icon: FileText, title: "Apply" },
  { icon: CheckCircle, title: "Shortlisting" },
  { icon: Video, title: "Interview" },
  { icon: BadgeCheck, title: "Offer" },
  { icon: UserPlus, title: "Onboarding" },
];

const HiringProcess = () => {
  return (
    <section className="py-16 bg-black text-white">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-purple-400">
          Hiring Process
        </h2>

        <div className="flex flex-col md:flex-row justify-center items-center gap-8">
          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.1 }}
              transition={{ delay: i * 0.2, type: "spring", stiffness: 300 }}
              className="flex flex-col items-center relative"
            >
              <s.icon className="w-20 h-20 text-purple-400 mb-2 drop-shadow-xl" />
              <p className="text-sm md:text-base font-semibold">{s.title}</p>

              {/* Horizontal line for desktop */}
              {i < steps.length - 1 && (
                <div className="hidden md:block w-24 h-1 bg-purple-500 mt-4 rounded-full" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HiringProcess;
