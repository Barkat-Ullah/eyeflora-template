"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionTitle from "../shared/SectionTitle";

interface WhyCard {
  id: string;
  image: string;
  alt: string;
  title: string;
  description: string;
  bullets: string[];
}

const whyCards: WhyCard[] = [
  {
    id: "personalized-care",
    image: "/images/why/Image (Personalized Vision Care).png",
    alt: "Optometrist conducting personalized vision test with adult patient",
    title: "Personalized Vision Care",
    description:
      "Every eye is unique and so is our care. We take time to understand your lifestyle, vision challenges.",
    bullets: [
      "Tailored eye exams and treatments",
      "Individual attention at every visit",
      "Care designed around your daily life",
    ],
  },
  {
    id: "advanced-technology",
    image: "/images/why/Image (Advanced Technology).png",
    alt: "Young girl having modern eye test with specialized trial frame equipment",
    title: "Advanced Technology",
    description:
      "We use modern diagnostic tools and up-to-date techniques to ensure precise results.",
    bullets: [
      "High-accuracy diagnostic equipment",
      "Early detection of eye conditions",
      "Stress-free, patient-friendly procedures",
    ],
  },
  {
    id: "care-inspired-by-trust",
    image: "/images/why/Image (Care Inspired by Trust).png",
    alt: "Compassionate eye specialist performing slit lamp examination in welcoming clinic",
    title: "Care Inspired by Trust",
    description:
      "Eyeflora blends medical expertise with a soothing, nature-inspired environment that helps you feel relaxed.",
    bullets: [
      "Calm, welcoming clinical spaces",
      "Experienced and compassionate specialists",
      "Long-term focus on eye health & wellness",
    ],
  },
];

const WhyEyeFloraSection: React.FC = () => {
  return (
    <section
      id="why-eyeflora"
      aria-label="Why Choose Eyeflora"
      className="w-full py-10 sm:py-14 md:py-18 lg:py-22 xl:py-24 bg-white"
    >
      <div className="w-[calc(100%-24px)] sm:w-[calc(100%-40px)] xl:w-[calc(100%-60px)] 2xl:w-[calc(100%-256px)] max-w-[1400px] mx-auto">
        {/* Reusable Section Header */}
        <SectionTitle
          subtitle="Why Eyeflora"
          title="Thoughtful Care for Clear, Healthy Vision"
          description="Choosing the right eye care provider matters. At Eyeflora, we combine clinical expertise with a calm, patient-first approach ensuring every visit feels personal, comfortable, and focused on your long-term vision health."
        />

        {/* 3-Column Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8 items-stretch">
          {whyCards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.55,
                delay: index * 0.12,
                ease: "easeOut",
              }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="bg-[#f4f7ee] rounded-[22px] sm:rounded-[28px] md:rounded-[32px] p-5 sm:p-6 md:p-7 xl:p-8 flex flex-col justify-between shadow-[0_8px_30px_rgba(27,43,13,0.04)] border border-[#1b2b0d]/5 group transition-all duration-300 hover:shadow-[0_16px_40px_rgba(27,43,13,0.08)]"
            >
              <div>
                {/* Card Top Image */}
                <div className="relative w-full rounded-[16px] sm:rounded-[20px] overflow-hidden bg-white/60 mb-5 sm:mb-6">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    width={411}
                    height={315}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 411px"
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Card Title & Description */}
                <div className="space-y-2.5 sm:space-y-3 mb-5 sm:mb-6 text-left">
                  <h3 className="font-primary font-bold text-xl sm:text-2xl text-[#1b2b0d] leading-snug break-words">
                    {card.title}
                  </h3>
                  <p className="font-primary text-[#3e433a] text-sm sm:text-base leading-relaxed break-words">
                    {card.description}
                  </p>
                </div>
              </div>

              {/* Bullet Points */}
              <ul className="space-y-2.5 sm:space-y-3 pt-4 border-t border-[#1b2b0d]/10 w-full text-left">
                {card.bullets.map((bullet) => (
                  <li
                    key={bullet}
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
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyEyeFloraSection;