"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionTitle from "../shared/SectionTitle";

const FeaturesSection: React.FC = () => {
  return (
    <section
      id="features"
      aria-label="Features - Online Eye Consultations"
      className="w-full py-10 sm:py-14 md:py-18 lg:py-22 xl:py-24 bg-white"
    >
      <div className="w-[calc(100%-24px)] sm:w-[calc(100%-40px)] xl:w-[calc(100%-60px)] 2xl:w-[calc(100%-256px)] max-w-[1400px] mx-auto">
        {/* Reusable Section Header */}
        <SectionTitle
          subtitle="Features"
          title="Connect With Eye Experts, Anytime"
          description="At Eyeflora, we believe that great vision begins with understanding. Our approach to eye care combines advanced medical expertise with a calm, patient-focused experience inspired by nature."
        />

        {/* 2-Column Features Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 xl:gap-10 items-stretch">
          {/* Card 1: Chat Consultation */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            whileHover={{ y: -6, transition: { duration: 0.3 } }}
            className="relative w-full rounded-[22px] sm:rounded-[30px] md:rounded-[36px] overflow-hidden shadow-[0_12px_36px_rgba(27,43,13,0.06)] border border-[#1b2b0d]/8 bg-[#f4f7ee] flex items-center justify-center p-3 sm:p-5 md:p-7 group transition-all duration-300 hover:shadow-[0_20px_48px_rgba(27,43,13,0.1)]"
          >
            <div className="w-full max-w-[620px] flex items-center justify-center">
              <Image
                src="/images/featureschat.png"
                alt="Live chat consultation with Eyeflora eye specialist"
                width={725}
                height={796}
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 650px"
                className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.02] rounded-2xl"
              />
            </div>
          </motion.div>

          {/* Card 2: Video Call Consultation */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            whileHover={{ y: -6, transition: { duration: 0.3 } }}
            className="relative w-full rounded-[22px] sm:rounded-[30px] md:rounded-[36px] overflow-hidden shadow-[0_12px_36px_rgba(27,43,13,0.06)] border border-[#1b2b0d]/8 bg-[#f4f7ee] flex items-center justify-center p-3 sm:p-5 md:p-7 group transition-all duration-300 hover:shadow-[0_20px_48px_rgba(27,43,13,0.1)]"
          >
            <div className="w-full max-w-[620px] flex items-center justify-center">
              <Image
                src="/images/featuresvideocall.png"
                alt="Virtual video consultation with Eyeflora optometrist"
                width={725}
                height={796}
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 650px"
                className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.02] rounded-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;