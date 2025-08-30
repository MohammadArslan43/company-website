// src/components/Navbar.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react"; // Added MessageCircle for Help
import { Link } from "react-router-dom";
import CyberChat from "./CyberChat"; // Import your chatbot component

const navItems = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Careers", path: "/careers" },
  { name: "Courses", path: "/course" },
  { name: "Contact Us", path: "/contact" },
];

// Animation Variants
const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.3 } },
};

const item = { hidden: { opacity: 0, y: -20 }, show: { opacity: 1, y: 0 } };
const dropdown = {
  hidden: { opacity: 0, y: -10, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -10, scale: 0.95 },
};

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <motion.nav
      className="bg-black text-white shadow-md p-4 relative z-50"
      variants={container}
      initial="hidden"
      animate="show"
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center relative">
        {/* Logo */}
        <motion.div
          className="text-2xl font-bold tracking-wide cursor-pointer text-indigo-400"
          variants={item}
        >
          <Link to="/">🔒 CyberSecure</Link>
        </motion.div>

        {/* Desktop Nav */}
        <motion.ul
          className="hidden md:flex space-x-8 font-medium text-lg items-center"
          variants={container}
        >
          {navItems.map((nav, index) => (
            <motion.li
              key={index}
              variants={item}
              whileHover={{ scale: 1.1, color: "#818cf8" }}
              className="cursor-pointer transition-colors"
            >
              <Link to={nav.path}>{nav.name}</Link>
            </motion.li>
          ))}

          {/* Help Button */}
          <motion.li variants={item} className="relative">
            <button
              onClick={() => setHelpOpen((prev) => !prev)}
              className="bg-indigo-400 text-black px-4 py-2 rounded-lg hover:bg-indigo-500 flex items-center gap-2"
            >
              <MessageCircle size={20} /> Help
            </button>
          </motion.li>
        </motion.ul>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-gray-900 shadow-lg rounded-lg mt-4 p-4 space-y-4"
          >
            {navItems.map((nav, index) => (
              <Link
                key={index}
                to={nav.path}
                onClick={() => setMenuOpen(false)}
                className="block cursor-pointer text-lg font-medium text-white hover:text-indigo-400 transition-colors"
              >
                {nav.name}
              </Link>
            ))}

            {/* Mobile Help */}
            <button
              onClick={() => setHelpOpen((prev) => !prev)}
              className="bg-indigo-400 text-black w-full px-4 py-2 rounded-lg hover:bg-indigo-500 flex items-center justify-center gap-2"
            >
              <MessageCircle size={20} /> Help
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CyberChat Modal */}
      <AnimatePresence>
        {helpOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-start p-4 md:p-10 z-50 overflow-auto"
          >
            <div className="relative w-full max-w-3xl">
              <button
                onClick={() => setHelpOpen(false)}
                className="absolute top-2 right-2 text-white text-2xl font-bold z-50"
              >
                &times;
              </button>
              <CyberChat />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
