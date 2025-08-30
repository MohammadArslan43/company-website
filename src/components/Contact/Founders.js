import React from "react";
import { motion } from "framer-motion";

const founders = [
  {
    name: "Sadique Riaz, PhD Scholar",
    role: "Co-Founder & Cybersecurity Expert",
    description:
      "Sadique Riaz is a visionary cybersecurity expert and PhD scholar specializing in ethical hacking, digital forensics, and threat intelligence. With over a decade of hands-on experience in cybersecurity, Sadique has worked with multinational corporations, government agencies, and startups to protect critical digital infrastructure. He has conducted extensive research on advanced persistent threats and has published numerous papers in renowned cybersecurity journals. As a passionate educator, Sadique believes in bridging the gap between theory and practice, designing courses that empower learners with real-world skills. At CyberSecureTell, he leads the research and development initiatives, ensuring that all our training programs and solutions remain cutting-edge, practical, and aligned with the latest industry standards. Outside of work, Sadique actively mentors aspiring cybersecurity professionals and contributes to global cybersecurity communities.",
    img: "https://media.licdn.com/dms/image/v2/D5603AQG5vcoRfoVKHQ/profile-displayphoto-crop_800_800/B56ZfP1w.UHoAQ-/0/1751538668652?e=1759363200&v=beta&t=1OF1To796pLQty9KoZeN3UNLneW3fLCrMJElliys0XE", // Replace with actual image
  },
  {
    name: "Minhaj Uddin, PhD Scholar",
    role: "Co-Founder & Security Strategist",
    description:
      "Minhaj Uddin is a distinguished cybersecurity strategist and PhD scholar with expertise in AI-driven security systems, network defense, and proactive threat management. Over the past 12 years, Minhaj has collaborated with Fortune 500 companies, government cybersecurity task forces, and academic institutions to design and implement robust security frameworks. His research focuses on predictive threat intelligence, automating cyber defense, and integrating AI into security operations. At CyberSecureTell, Minhaj spearheads the strategic direction of our courses, workshops, and corporate solutions, ensuring that learners gain practical, hands-on experience while staying ahead of emerging threats. He is also deeply committed to mentorship and community building, frequently conducting seminars, webinars, and hackathons to inspire the next generation of cybersecurity experts. Minhaj’s vision is to create a world where digital assets are safeguarded by well-trained, proactive cybersecurity professionals.",
    img: "https://media.licdn.com/dms/image/v2/D5603AQE6-XgwxWnWaA/profile-displayphoto-shrink_800_800/B56ZdT1kUEGQAc-/0/1749458241611?e=1759363200&v=beta&t=4mmLkEpVuSgnIVaG3zmBi6OxI2D_JUNTzVHk1UboRek", // Replace with actual image
  },
];

const Founders = () => {
  return (
    <section className="w-full py-20 px-6 sm:px-12 md:px-20 bg-gray-900">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="max-w-6xl mx-auto text-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-purple-400 mb-12">
          Meet Our Founders
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
          {founders.map((founder, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.3, duration: 0.8 }}
              className="bg-gray-800 p-6 rounded-xl border border-purple-500/30 shadow-lg flex flex-col items-center text-center"
            >
              <img
                src={founder.img}
                alt={founder.name}
                className="w-32 h-32 rounded-full mb-4 border-2 border-purple-400 object-cover"
              />
              <h3 className="text-xl font-semibold text-purple-300">
                {founder.name}
              </h3>
              <p className="text-purple-400 text-sm mb-4">{founder.role}</p>
              <p className="text-gray-300 text-sm leading-relaxed">
                {founder.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Founders;
