"use client";

import React from "react";
import PageHeroBanner from "@/app/components/shared/PageHeroBanner";
import AboutSection from "@/app/components/pages/AboutSection";
import WhyEyeFloraSection from "@/app/components/pages/WhyEyeFloraSection";
import HowItWorks from "@/app/components/pages/HowItWorks";
import AppointmentSection from "@/app/components/pages/AppointmentSection";
import InfinitySlider from "@/app/components/InfinitySlider";
import NewsletterSection from "@/app/components/NewsletterSection";

export default function AboutUsPage() {
  return (
    <div className="w-full flex flex-col">
      {/* Global Page Hero Banner */}
      <PageHeroBanner
        title="About Us"
        imageSrc="/globalimages/about.jpg"
        imageAlt="About Eyeflora Eye Care Clinic"
      />

      {/* About Section */}
      <AboutSection />

      {/* Why Choose Eyeflora Section */}
      <WhyEyeFloraSection />

      {/* How It Works - 3 Step Process */}
      <HowItWorks />

      {/* Appointment CTA Banner */}
      <AppointmentSection />

      {/* Infinity Image Slider */}
      <InfinitySlider />

      {/* Newsletter Signup Section */}
      <NewsletterSection />
    </div>
  );
}
