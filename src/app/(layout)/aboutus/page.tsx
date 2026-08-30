"use client";

import React from "react";
import PageHeroBanner from "@/app/components/shared/PageHeroBanner";
import AboutHeroDetailSection from "@/app/components/pages/about/AboutHeroDetailSection";
import AboutMissionSection from "@/app/components/pages/about/AboutMissionSection";
import AboutWhyDifferentSection from "@/app/components/pages/about/AboutWhyDifferentSection";
import AboutTeamSection from "@/app/components/pages/about/AboutTeamSection";
import AboutTestimonialSection from "@/app/components/pages/about/AboutTestimonialSection";
import InfinitySlider from "@/app/components/InfinitySlider";
import NewsletterSection from "@/app/components/NewsletterSection";

export default function AboutUsPage() {
  return (
    <div className="w-full flex flex-col mt-4">
      {/* Global Page Hero Banner */}
      <PageHeroBanner
        title="About Us"
        imageSrc="/globalimages/about.jpg"
        imageAlt="About Eyeflora Eye Care Clinic"
      />

      {/* Section 1: Thoughtful Eye Care, Designed Around You */}
      <AboutHeroDetailSection />

      {/* Section 2: Caring for Vision, Building Confidence */}
      <AboutMissionSection />

      {/* Section 3: What Makes Eyeflora Truly Different */}
      <AboutWhyDifferentSection />

      {/* Section 4: Experts Dedicated to Your Vision (Team) */}
      <AboutTeamSection />

      {/* Section 5: What Our Patients Say (Testimonials) */}
      <AboutTestimonialSection />

      {/* Shared Bottom Slider & Newsletter */}
      <InfinitySlider />
      <NewsletterSection />
    </div>
  );
}
