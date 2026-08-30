"use client";

import React from "react";
import HeroSection from "./pages/HeroSection";
import InfinitySlider from "./InfinitySlider";
import NewsletterSection from "./NewsletterSection";

const HomeSection: React.FC = () => {
  return (
    <div className="w-full flex flex-col">
      {/* Hero Section */}
      <HeroSection />

      {/* Infinity Image Slider */}
      <InfinitySlider />

      {/* Newsletter Signup Section */}
      <NewsletterSection />
    </div>
  );
};

export default HomeSection;