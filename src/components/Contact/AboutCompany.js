import React from "react";
import { motion } from "framer-motion";

const AboutCompany = () => {
  return (
    <section className="w-full py-20 px-6 sm:px-12 md:px-20 bg-gray-900">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto text-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-purple-400 mb-6">
          About CyberSecureTell
        </h2>
        <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-4">
          CyberSecureTell is a **global leader in cybersecurity solutions and professional training**, committed to protecting digital assets for individuals and organizations worldwide. Founded by a team of PhD scholars and experienced cybersecurity professionals, we provide **cutting-edge guidance, innovative tools, and hands-on learning** to stay ahead of evolving threats.
        </p>
        <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-4">
          Our mission is to **empower businesses and learners with the knowledge and skills** to detect, prevent, and respond to cyber threats effectively. From beginners to advanced professionals, we design our programs to be practical, interactive, and industry-relevant.
        </p>
        <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-4">
          At CyberSecureTell, we offer:
          <ul className="list-disc list-inside mt-2 text-gray-400">
            <li>Comprehensive **cybersecurity courses** covering ethical hacking, cloud security, AI in cybersecurity, digital forensics, and more.</li>
            <li>**Hands-on labs and live projects** to practice real-world scenarios safely.</li>
            <li>**Expert mentorship** from industry leaders and PhD scholars.</li>
            <li>**Certifications** to showcase your skills and enhance your career opportunities.</li>
            <li>**Community support** through forums, Q&A sessions, and webinars.</li>
          </ul>
        </p>
        <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
          With a track record of training thousands of professionals and securing organizations globally, CyberSecureTell is your **trusted partner in building a secure digital future**.
        </p>
      </motion.div>
    </section>
  );
};

export default AboutCompany;
