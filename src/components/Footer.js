import React from "react";
import {
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-12">
      {/* Bold top line */}
      <div className="w-full h-0.5 bg-indigo-400 mb-8"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div>
          <h3 className="text-2xl font-bold text-indigo-400 mb-4">
            CyberSecure
          </h3>
          <p className="text-gray-300 text-base sm:text-lg">
            We provide cutting-edge cybersecurity solutions to protect your
            digital assets and ensure business continuity. Trust us to secure
            your future.
          </p>

          {/* Social Media */}
          <div className="flex mt-4 space-x-4">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-indigo-400 transition-colors duration-300"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-indigo-400 transition-colors duration-300"
            >
              <Twitter className="w-6 h-6" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-indigo-400 transition-colors duration-300"
            >
              <Facebook className="w-6 h-6" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-indigo-400 transition-colors duration-300"
            >
              <Instagram className="w-6 h-6" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-indigo-400 mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2 text-gray-300 text-base sm:text-lg">
            <li>
              <a
                href="#services"
                className="hover:text-indigo-400 transition-colors duration-300"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="hover:text-indigo-400 transition-colors duration-300"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#team"
                className="hover:text-indigo-400 transition-colors duration-300"
              >
                Team
              </a>
            </li>
            <li>
              <a
                href="#faq"
                className="hover:text-indigo-400 transition-colors duration-300"
              >
                FAQ
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="hover:text-indigo-400 transition-colors duration-300"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold text-indigo-400 mb-4">
            Contact Us
          </h3>
          <ul className="space-y-2 text-gray-300 text-base sm:text-lg">
            <li className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-indigo-400" /> 123 Cyber St, Tech
              City
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-indigo-400" /> info@cybersecure.com
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-indigo-400" /> +1 (555) 123-4567
            </li>
          </ul>
        </div>

        {/* Newsletter / CTA */}
        <div>
          <h3 className="text-xl font-semibold text-indigo-400 mb-4">
            Stay Updated
          </h3>
          <p className="text-gray-300 text-base sm:text-lg mb-4">
            Subscribe to our newsletter for the latest cybersecurity insights
            and tips.
          </p>
          <form className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-md bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-indigo-400"
            />
            <button
              type="submit"
              className="px-4 py-3 bg-indigo-400 text-black font-semibold rounded-md hover:bg-indigo-500 transition-colors duration-300"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-400 text-base sm:text-lg">
        &copy; {new Date().getFullYear()} CyberSecure. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
