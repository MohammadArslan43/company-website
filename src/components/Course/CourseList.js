import React from "react";
import CourseCard from "./CourseCard";

// Array of 12 courses
const courses = [
  {
    logo: "https://cdn-icons-png.flaticon.com/512/226/226777.png",
    title: "Cybersecurity Basics",
    description: "Learn the fundamentals of cybersecurity and protect digital assets.",
    price: "$99",
  },
  {
    logo: "https://cdn-icons-png.flaticon.com/512/919/919836.png",
    title: "Ethical Hacking",
    description: "Hands-on course on penetration testing and ethical hacking techniques.",
    price: "$149",
  },
  {
    logo: "https://cdn-icons-png.flaticon.com/512/1055/1055687.png",
    title: "Cloud Security",
    description: "Master cloud platforms and secure cloud infrastructures effectively.",
    price: "$129",
  },
  {
    logo: "https://cdn-icons-png.flaticon.com/512/906/906175.png",
    title: "AI & Cybersecurity",
    description: "Learn to use AI in threat detection and cyber defense strategies.",
    price: "$179",
  },
  {
    logo: "https://cdn-icons-png.flaticon.com/512/906/906176.png",
    title: "Network Security",
    description: "Secure networks from attacks and manage firewalls efficiently.",
    price: "$139",
  },
  {
    logo: "https://cdn-icons-png.flaticon.com/512/906/906177.png",
    title: "Digital Forensics",
    description: "Investigate cybercrimes and recover digital evidence.",
    price: "$159",
  },
  {
    logo: "https://cdn-icons-png.flaticon.com/512/906/906178.png",
    title: "Malware Analysis",
    description: "Analyze and defend against viruses, worms, and malware.",
    price: "$149",
  },
  {
    logo: "https://cdn-icons-png.flaticon.com/512/906/906179.png",
    title: "Penetration Testing",
    description: "Simulate attacks to find vulnerabilities in real-world systems.",
    price: "$169",
  },
  {
    logo: "https://cdn-icons-png.flaticon.com/512/906/906180.png",
    title: "Cyber Threat Intelligence",
    description: "Track and predict cyber threats for proactive defense.",
    price: "$159",
  },
  {
    logo: "https://cdn-icons-png.flaticon.com/512/906/906181.png",
    title: "Incident Response",
    description: "Learn to respond to cyber incidents and minimize damage.",
    price: "$149",
  },
  {
    logo: "https://cdn-icons-png.flaticon.com/512/3043/3043349.png",
    title: "IoT Security",
    description: "Secure Internet of Things devices and protocols against threats.",
    price: "$129",
  },
  {
    logo: "https://cdn-icons-png.flaticon.com/512/1051/1051253.png",
    title: "Blockchain Security",
    description: "Understand and secure blockchain networks and smart contracts.",
    price: "$159",
  },
];

const CourseList = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
      {courses.map((course, index) => (
        <CourseCard
          key={index}
          logo={course.logo}
          title={course.title}
          description={course.description}
          price={course.price}
        />
      ))}
    </div>
  );
};

export default CourseList;
