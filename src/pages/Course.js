import React from "react";
import Navbar from "../components/Navbar";
import CourseList from "../components/Course/CourseList";
import InstructorProfiles from "../components/Course/InstructorProfiles";
import CourseFeatures from "../components/Course/CourseFeatures";
import PricingPackages from "../components/Course/PricingPackages";
import CertificationSection from "../components/Course/CertificationSection";
import FAQSection from "../components/Course/FAQSection";
import EnrollmentCTA from "../components/Course/EnrollmentCTA";
import Footer from "../components/Footer";

const Courses = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      <Navbar />

      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 max-w-6xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-12 text-purple-400">
          Explore Our Courses
        </h2>

        <CourseList />
      </section>

      <InstructorProfiles />
      <CourseFeatures />
      <PricingPackages />
      <CertificationSection />
      <FAQSection />
      <EnrollmentCTA />
      <Footer />
    </div>
  );
};

export default Courses;
