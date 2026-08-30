"use client";

import React from "react";
import PageHeroBanner from "@/app/components/shared/PageHeroBanner";
import BlogSection from "@/app/components/pages/BlogSection";
import InfinitySlider from "@/app/components/InfinitySlider";
import NewsletterSection from "@/app/components/NewsletterSection";

export default function BlogsPage() {
  return (
    <div className="w-full flex flex-col mt-4">
      {/* Global Page Hero Banner */}
      <PageHeroBanner
        title="Our Blogs"
        imageSrc="/globalimages/blog-archive.jpg"
        imageAlt="Eyeflora Eye Care Insights & Tips"
      />

      {/* Blog Cards Section */}
      <BlogSection />

      {/* Infinity Image Slider */}
      <InfinitySlider />

      {/* Newsletter Signup Section */}
      <NewsletterSection />
    </div>
  );
}
