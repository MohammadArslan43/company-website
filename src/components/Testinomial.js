import React from "react";
import AliceCarousel from "react-alice-carousel";
import { motion } from "framer-motion";
import "react-alice-carousel/lib/alice-carousel.css";

const testimonials = [
  {
    id: 1,
    name: "John Doe",
    role: "CEO, TechCorp",
    quote:
      "Their cybersecurity team protected our systems proactively. We’ve never felt more secure.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Jane Smith",
    role: "CTO, FinTech Solutions",
    quote:
      "AI-driven monitoring and rapid response have saved us from multiple threats. Highly recommended!",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 3,
    name: "Michael Lee",
    role: "Founder, CloudNet",
    quote:
      "Professional, reliable, and always ahead of cyber threats. The team is amazing.",
    avatar: "https://randomuser.me/api/portraits/men/56.jpg",
  },
  {
    id: 4,
    name: "Emily Clark",
    role: "Security Manager, SafeTech",
    quote:
      "Excellent support and proactive defense. I trust them with all our systems.",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    id: 5,
    name: "David Brown",
    role: "IT Director, CloudNet",
    quote:
      "Rapid incident response saved us multiple times. Highly skilled team!",
    avatar: "https://randomuser.me/api/portraits/men/77.jpg",
  },
];

const Testimonials = () => {
  const items = testimonials.map((testimonial, index) => (
    <motion.div
      key={testimonial.id}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.7,
        delay: index * 0.2,
        type: "spring",
        stiffness: 120,
      }}
      className="bg-gray-900 border border-gray-700 rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center mx-2 hover:shadow-indigo-500/40 transition-all duration-300"
    >
      <img
        src={testimonial.avatar}
        alt={testimonial.name}
        className="w-20 h-20 rounded-full mb-4 border-2 border-indigo-400"
      />
      <p className="text-gray-300 text-sm sm:text-base mb-4 italic">
        "{testimonial.quote}"
      </p>
      <h3 className="text-lg font-bold text-indigo-400 mb-1">
        {testimonial.name}
      </h3>
      <p className="text-gray-400 text-sm">{testimonial.role}</p>
    </motion.div>
  ));

  return (
    <section className="py-16 bg-black text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12 leading-snug">
          What Our <span className="text-indigo-400">Clients Say</span>
        </h2>

        <AliceCarousel
          mouseTracking
          items={items}
          autoPlay
          autoPlayInterval={1000} // ✅ 1 second interval
          infinite
          disableButtonsControls
          responsive={{
            0: { items: 1 },
            640: { items: 1 },
            768: { items: 2 },
            1024: { items: 3 },
          }}
          paddingLeft={10}
          paddingRight={10}
        />
      </div>
    </section>
  );
};

export default Testimonials;
