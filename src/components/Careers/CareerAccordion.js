import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const sections = [
  {
    title: "Internship Opportunity",
    content: `CipherWall offers structured internship experiences. Interns work on research, drafting briefs, notes, and assisting attorneys.`,
  },
  {
    title: "Eligibility & Selection",
    content: `✔️ Law students (2nd year onwards).  
✔️ Apply 30–45 days in advance with resume & cover letter at info@nyayeforum.com.`,
  },
  {
    title: "Internship Program",
    content: `Rotations across practice groups, final project & presentation required.`,
  },
  {
    title: "Post-Internship Formality",
    content: `Interns submit a report & presentation. Certificates issued. Top performers may get job offers.`,
  },
  {
    title: "Dress Code",
    content: `👩 Female: Semi-formal western/Indian.  
👨 Male: Trousers, shirts, jackets (winter).  
❌ No casual wear, sneakers (except Sat).`,
  },
  {
    title: "Office Timings",
    content: `🕙 10 AM – 7 PM (Mon–Sat, except 2nd & 4th Sat).`,
  },
  {
    title: "Do's & Don'ts",
    content: `✔️ Bring your own laptop.  
❌ No USBs/pen drives.  
❌ No sharing confidential data.`,
  },
  {
    title: "Stipend",
    content: `Internship is unpaid. Exceptional interns may get employment offers.`,
  },
];

const CareerAccordion = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="space-y-3 sm:space-y-4">
      {sections.map((sec, i) => (
        <div key={i} className="border border-gray-700 rounded-xl overflow-hidden">
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="w-full flex justify-between items-center px-4 sm:px-5 py-3 sm:py-4 bg-gray-800/60 hover:bg-gray-800 transition text-sm sm:text-base"
          >
            <span className="font-semibold text-indigo-400">{sec.title}</span>
            <ChevronDown
              className={`w-4 sm:w-5 h-4 sm:h-5 text-indigo-300 transform transition-transform ${
                openIndex === i ? "rotate-180" : ""
              }`}
            />
          </button>
          {openIndex === i && (
            <motion.div
              className="px-4 sm:px-5 py-3 sm:py-4 text-gray-300 whitespace-pre-line bg-gray-900/50 text-sm sm:text-base"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              transition={{ duration: 0.4 }}
            >
              {sec.content}
            </motion.div>
          )}
        </div>
      ))}
    </div>
  );
};

export default CareerAccordion;
