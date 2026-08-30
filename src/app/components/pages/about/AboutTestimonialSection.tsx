"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import SectionTitle from "../../shared/SectionTitle";

interface Testimonial {
  id: string;
  headline: string;
  body: string;
  author: string;
  role: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    id: "testimonial-1",
    headline: "Exceptional care from start to finish.",
    body: "The entire team is welcoming and genuinely attentive. The specialist explained everything clearly, which made me feel confident and supported throughout my treatment.",
    author: "Sophia Martinez",
    role: "Verified Patient",
    image: "/images/slider/choose-us-1.jpg",
  },
  {
    id: "testimonial-2",
    headline: "A calm, reassuring clinic experience.",
    body: "From the unhurried consultation to the state-of-the-art diagnostic equipment, Eyeflora provided the best eye examination I have ever experienced. My new lenses are perfect!",
    author: "David Harrison",
    role: "Verified Patient",
    image: "/images/slider/choose-us-2.jpg",
  },
  {
    id: "testimonial-3",
    headline: "Wonderful with children and families.",
    body: "My daughter was nervous about her first eye exam, but the doctors were so gentle and patient. She actually enjoyed the visit and loves her new glasses.",
    author: "Elena Rostova",
    role: "Verified Patient",
    image: "/images/slider/choose-us-3.jpg",
  },
];

const AboutTestimonialSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const current = testimonials[currentIndex];

  return (
    <section
      id="patient-stories"
      aria-label="What Our Patients Say"
      className="w-full py-10 sm:py-14 md:py-18 bg-white"
    >
      <div className="w-[calc(100%-24px)] sm:w-[calc(100%-40px)] xl:w-[calc(100%-60px)] 2xl:w-[calc(100%-256px)] max-w-[1400px] mx-auto">
        {/* Reusable Section Header */}
        <SectionTitle
          subtitle="Patient stories"
          title="What Our Patients Say"
          description="We are proud to support our patients on their journey to clearer, healthier vision. Here’s what they have to say about their experience with Eyeflora."
        />

        {/* Testimonial Card Container */}
        <div className="relative bg-[#f4f7ee] rounded-[22px] sm:rounded-[32px] md:rounded-[40px] p-6 sm:p-8 md:p-12 lg:p-14 border border-[#1b2b0d]/5 shadow-[0_12px_40px_rgba(27,43,13,0.04)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Quote & Testimonial Text */}
            <div className="col-span-1 lg:col-span-7 flex flex-col justify-between text-left space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="space-y-4 sm:space-y-5"
                >
                  <div className="w-10 h-10 rounded-full bg-[#9fec5a]/30 text-[#1c3802] flex items-center justify-center">
                    <Quote className="w-5 h-5" />
                  </div>

                  <h3 className="font-primary font-bold text-2xl sm:text-3xl md:text-[34px] text-[#1b2b0d] leading-snug break-words">
                    &ldquo;{current.headline}&rdquo;
                  </h3>

                  <p className="font-primary text-[#3e433a] text-sm sm:text-base md:text-lg leading-relaxed break-words">
                    {current.body}
                  </p>

                  <div className="pt-2">
                    <h4 className="font-primary font-bold text-base sm:text-lg text-[#1b2b0d]">
                      {current.author}
                    </h4>
                    <p className="font-primary text-xs sm:text-sm text-[#3e433a]/80">
                      {current.role}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Controls */}
              <div className="flex items-center gap-3 pt-4">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="w-11 h-11 rounded-full bg-white border border-[#1b2b0d]/10 flex items-center justify-center text-[#1b2b0d] hover:bg-[#9fec5a] hover:border-[#9fec5a] transition-all duration-200 shadow-xs cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="w-11 h-11 rounded-full bg-white border border-[#1b2b0d]/10 flex items-center justify-center text-[#1b2b0d] hover:bg-[#9fec5a] hover:border-[#9fec5a] transition-all duration-200 shadow-xs cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <span className="font-primary text-xs sm:text-sm text-[#3e433a]/70 ml-2">
                  0{currentIndex + 1} / 0{testimonials.length}
                </span>
              </div>
            </div>

            {/* Right Column: Patient Image */}
            <div className="col-span-1 lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[420px] aspect-[4/3] sm:aspect-[4/3] rounded-[18px] sm:rounded-[26px] overflow-hidden shadow-sm border border-[#1b2b0d]/10 bg-white">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.45 }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={current.image}
                      alt={current.author}
                      fill
                      sizes="(max-width: 640px) 100vw, 420px"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTestimonialSection;
