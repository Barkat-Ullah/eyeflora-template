"use client";

import PageHeroBanner from "@/app/components/shared/PageHeroBanner";
import ServicesSection from "@/app/components/pages/ServicesSection";
import AppointmentSection from "@/app/components/pages/AppointmentSection";
import InfinitySlider from "@/app/components/InfinitySlider";
import NewsletterSection from "@/app/components/NewsletterSection";

export default function ServicesPage() {
  return (
    <div className="w-full flex flex-col mt-4">
      {/* Global Page Hero Banner */}
      <PageHeroBanner
        title="Service"
        imageSrc="/globalimages/service-archive.jpg"
        imageAlt="Eyeflora Eye Care Clinical Services"
      />

      {/* Services List & Slit-lamp Visual */}
      <ServicesSection />

      {/* Appointment CTA Banner */}
      <AppointmentSection />

      {/* Infinity Image Slider */}
      <InfinitySlider />

      {/* Newsletter Signup Section */}
      <NewsletterSection />
    </div>
  );
}
