import React, { useState } from "react";
import { motion } from "framer-motion";

const jobs = [
  { title: "🔐 Cybersecurity Analyst", type: "Remote", location: "Worldwide" },
  { title: "🛡️ Security Intern", type: "Internship", location: "Delhi NCR" },
  { title: "💻 Full-Stack Developer", type: "Full-Time", location: "Hybrid" },
  { title: "🌐 Cloud Security Engineer", type: "Full-Time", location: "Bangalore, India" },
  { title: "🧑‍💻 Penetration Tester", type: "Remote", location: "Worldwide" },
  { title: "🤖 AI Security Research Intern", type: "Internship", location: "Remote / Hybrid" },
  { title: "📊 Cyber Risk Consultant", type: "Full-Time", location: "Mumbai, India" },
  { title: "🔎 Threat Intelligence Analyst", type: "Remote", location: "Global" },
];

const filters = ["All", "Remote", "Internship", "Full-Time"];

const OpenPositions = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredJobs =
    activeFilter === "All"
      ? jobs
      : jobs.filter((job) => job.type === activeFilter);

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-b from-black via-gray-900 to-black text-white relative overflow-hidden">
      {/* Subtle cyber glow background */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/5 to-cyan-500/10 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 md:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 sm:mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          🚀 Open Positions
        </h2>
        <p className="text-gray-400 mb-8 sm:mb-10 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
          Join our mission to protect the digital world. Explore opportunities that let you grow, innovate, and make an impact.
        </p>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8 sm:mb-12">
          {filters.map((f, i) => (
            <button
              key={i}
              onClick={() => setActiveFilter(f)}
              className={`px-4 sm:px-5 py-2 rounded-full font-semibold text-sm sm:text-base transition ${
                activeFilter === f
                  ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-black shadow-lg"
                  : "border border-cyan-500 text-cyan-400 hover:bg-cyan-500/20"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Job Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {filteredJobs.map((job, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-4 sm:p-6 bg-gray-800/80 backdrop-blur-md rounded-xl shadow-lg border border-cyan-500/20 hover:border-cyan-400 hover:shadow-cyan-500/30 transition relative"
            >
              <h3 className="text-lg sm:text-xl font-semibold text-white">{job.title}</h3>
              <p className="text-gray-400 mt-1 sm:mt-2 text-sm sm:text-base">{job.location}</p>
              <span className="text-sm sm:text-base text-cyan-400 font-semibold block mt-1">
                {job.type}
              </span>
              <button className="mt-4 sm:mt-6 px-3 sm:px-4 py-2 sm:py-3 w-full bg-gradient-to-r from-cyan-500 to-purple-500 text-black font-bold rounded-lg hover:opacity-90 transition text-sm sm:text-base">
                Join Now 🚀
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OpenPositions;
