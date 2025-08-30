import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqData = [
  {
    question: "What is penetration testing?",
    answer:
      "Penetration testing is a simulated cyber attack against your system to identify vulnerabilities and strengthen security before real attackers exploit them.",
  },
  {
    question: "Why is cybersecurity important for businesses?",
    answer:
      "Cybersecurity protects sensitive data, prevents financial loss, maintains customer trust, and ensures business continuity in an increasingly digital world.",
  },
  {
    question: "What are common types of cyber threats?",
    answer:
      "Common threats include malware, ransomware, phishing attacks, DDoS attacks, insider threats, and social engineering.",
  },
  {
    question: "How often should I perform security audits?",
    answer:
      "Security audits should be performed at least annually, with more frequent reviews for critical systems or after major changes in infrastructure.",
  },
  {
    question: "What is multi-factor authentication (MFA)?",
    answer:
      "MFA is a security system that requires multiple forms of verification (e.g., password + SMS code) to access accounts, adding an extra layer of protection.",
  },
  {
    question: "How can AI help in cybersecurity?",
    answer:
      "AI can detect unusual behavior, identify potential threats faster, predict attacks, and automate responses to reduce human error and reaction time.",
  },
  {
    question: "What is data encryption?",
    answer:
      "Data encryption converts sensitive information into coded data, making it unreadable to unauthorized users and protecting it during storage and transmission.",
  },
  {
    question: "What is a firewall?",
    answer:
      "A firewall monitors and controls incoming and outgoing network traffic, creating a barrier between trusted internal networks and untrusted external networks.",
  },
  {
    question: "What are ethical hacking services?",
    answer:
      "Ethical hacking involves authorized security experts attempting to breach systems to find vulnerabilities before malicious hackers can exploit them.",
  },
  {
    question: "How do I respond to a cybersecurity incident?",
    answer:
      "Immediately isolate affected systems, assess the impact, follow your incident response plan, notify relevant stakeholders, and investigate to prevent recurrence.",
  },
];

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleIndex = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-black text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          Frequently Asked <span className="text-indigo-400">Questions</span>
        </h2>

        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div
              key={index}
              className="bg-gray-900 border border-gray-700 rounded-2xl"
            >
              {/* Question */}
              <button
                onClick={() => toggleIndex(index)}
                className="w-full px-6 py-4 text-left flex justify-between items-center text-indigo-400 font-semibold hover:bg-gray-800 transition-colors duration-300 rounded-2xl"
              >
                {item.question}
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Answer */}
              {openIndex === index && (
                <div className="px-6 py-4 text-gray-300 text-sm sm:text-base">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
