"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionTitle from "../shared/SectionTitle";

interface StepItem {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  keyPoints: string[];
}

const steps: StepItem[] = [
  {
    id: "step-1",
    stepNumber: "Step 01",
    title: "Book Your Appointment",
    description:
      "Schedule your eye exam or consultation online in just a few clicks choose a time that fits your routine.",
    keyPoints: [
      "Easy online booking",
      "Flexible appointment slots",
      "Instant confirmation",
    ],
  },
  {
    id: "step-2",
    stepNumber: "Step 02",
    title: "Meet Our Eye Specialists",
    description:
      "Visit our clinic or connect online through live chat or video consultation to discuss your vision concerns.",
    keyPoints: [
      "In-person or virtual consultation",
      "Advanced eye examination",
      "Personalized care approach",
    ],
  },
  {
    id: "step-3",
    stepNumber: "Step 03",
    title: "Receive Personalized Care",
    description:
      "Get tailored treatment, follow-up support designed specifically for your eye health.",
    keyPoints: [
      "Custom treatment plans",
      "Clear guidance & aftercare",
      "Long-term vision support",
    ],
  },
];

const HowItWorks: React.FC = () => {
  return (
    <section
      id="how-it-works"
      aria-label="How Eyeflora Works"
      className="w-full py-10 sm:py-14 md:py-18 lg:py-22 xl:py-24 bg-white"
    >
      <div className="w-[calc(100%-24px)] sm:w-[calc(100%-40px)] xl:w-[calc(100%-60px)] 2xl:w-[calc(100%-256px)] max-w-[1400px] mx-auto">
        {/* Reusable Section Header */}
        <SectionTitle
          subtitle="How it works"
          title="Simple Steps to Healthier Vision"
          description="Getting expert eye care at Eyeflora is easy and stress-free. Our process is designed to be clear, comfortable, and centered around your needs."
        />

        {/* 3-Column Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8 items-stretch">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.55,
                delay: index * 0.12,
                ease: "easeOut",
              }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="bg-[#f4f7ee] rounded-[22px] sm:rounded-[28px] md:rounded-[32px] p-6 sm:p-7 md:p-8 xl:p-9 flex flex-col justify-between shadow-[0_8px_30px_rgba(27,43,13,0.04)] border border-[#1b2b0d]/5 group transition-all duration-300 hover:shadow-[0_16px_40px_rgba(27,43,13,0.08)]"
            >
              <div>
                {/* Step Number Tag */}
                <h3 className="font-primary font-bold text-3xl sm:text-4xl lg:text-[40px] text-[#1b2b0d] mb-6 sm:mb-8 leading-none select-none">
                  {step.stepNumber}
                </h3>

                {/* Step Title & Description */}
                <div className="space-y-2.5 sm:space-y-3 mb-6 sm:mb-8 text-left">
                  <h4 className="font-primary font-bold text-xl sm:text-2xl text-[#1b2b0d] leading-snug break-words">
                    {step.title}
                  </h4>
                  <p className="font-primary text-[#3e433a] text-sm sm:text-base leading-relaxed break-words">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Key Points List */}
              <div className="space-y-3 pt-5 border-t border-[#1b2b0d]/10 w-full text-left">
                <p className="font-primary font-semibold text-sm sm:text-base text-[#1b2b0d]">
                  Key Points:
                </p>
                <ul className="space-y-2.5">
                  {step.keyPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 group/item"
                    >
                      <div className="w-[18px] h-[18px] flex-shrink-0 flex items-center justify-center mt-0.5">
                        <Image
                          src="/images/eye-icon.svg"
                          alt=""
                          width={18}
                          height={16}
                          className="w-[17px] h-auto object-contain transition-transform duration-200 group-hover/item:scale-110"
                          aria-hidden="true"
                        />
                      </div>
                      <span className="font-primary text-[#3e433a] text-xs sm:text-sm md:text-[15px] font-medium leading-snug break-words">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
