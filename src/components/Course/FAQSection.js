import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  { question: "Do I need prior experience?", answer: "No prior experience is required for beginner courses. Advanced courses may require basic knowledge of networking or security." },
  { question: "How do I get a certificate?", answer: "Upon completing the course and passing assessments, you will receive a digital certificate that can be downloaded or shared on LinkedIn." },
  { question: "Are there hands-on labs?", answer: "Yes! All our courses include hands-on labs and practical exercises to apply what you learn." },
  { question: "Can I access courses on mobile?", answer: "Absolutely! All our courses are fully responsive and can be accessed on smartphones and tablets." },
  { question: "What is the course duration?", answer: "Course durations vary from 4 weeks to 12 weeks, depending on the course and learning pace." },
  { question: "Are the courses self-paced?", answer: "Yes! Most courses are self-paced, allowing you to learn at your own convenience." },
  { question: "Do you offer support during the course?", answer: "Yes! Our instructors and community mentors provide support and answer queries throughout the course." },
  { question: "Is there any refund policy?", answer: "We offer a 7-day refund policy for all courses if you are not satisfied." },
  { question: "Can I enroll in multiple courses at once?", answer: "Yes! You can enroll in multiple courses and even get special bundle discounts." },
  { question: "Are there live sessions?", answer: "Some advanced courses include live interactive sessions with instructors to enhance your learning experience." },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-16 bg-gray-900 text-white px-6 sm:px-8 md:px-12 max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-purple-400 text-center mb-12">
        Frequently Asked Questions
      </h2>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="border border-gray-700 rounded-xl overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full flex justify-between items-center px-5 py-4 bg-gray-800 hover:bg-gray-800/90 transition"
            >
              <span className="font-semibold text-purple-400">{faq.question}</span>
              <ChevronDown
                className={`w-5 h-5 text-purple-300 transform transition-transform ${openIndex === index ? "rotate-180" : ""}`}
              />
            </button>

            {openIndex === index && (
              <motion.div
                className="px-5 py-4 text-gray-300 bg-gray-900"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                transition={{ duration: 0.4 }}
              >
                {faq.answer}
              </motion.div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;
