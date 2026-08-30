"use client";

import React from "react";
import HeroSection from "./pages/HeroSection";
import AboutSection from "./pages/AboutSection";
import FeaturesSection from "./pages/FeaturesSection";
import WhyEyeFloraSection from "./pages/WhyEyeFloraSection";
import ServicesSection from "./pages/ServicesSection";
import HowItWorks from "./pages/HowItWorks";
import AppointmentSection from "./pages/AppointmentSection";
import BlogSection from "./pages/BlogSection";
import Faq from "./pages/Faq";
import InfinitySlider from "./InfinitySlider";
import NewsletterSection from "./NewsletterSection";

const HomeSection: React.FC = () => {
  return (
    <div className="w-full flex flex-col">
      {/* Hero Section */}
      <HeroSection />

      {/* About Us Section */}
      <AboutSection />

      {/* Features - Online Consultation Section */}
      <FeaturesSection />

      {/* Why Choose Eyeflora Section */}
      <WhyEyeFloraSection />

      {/* Services Section */}
      <ServicesSection />

      {/* How It Works - 3 Step Process */}
      <HowItWorks />

      {/* Appointment CTA Banner */}
      <AppointmentSection />

      {/* Blog & Vision Insights Section */}
      <BlogSection />

      {/* Frequently Asked Questions Section */}
      <Faq />

      {/* Infinity Image Slider */}
      <InfinitySlider />

      {/* Newsletter Signup Section */}
      <NewsletterSection />
    </div>
  );
};

export default HomeSection;