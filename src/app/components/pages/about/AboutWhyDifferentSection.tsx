"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionTitle from "../../shared/SectionTitle";

interface DifferentCard {
  id: string;
  title: string;
  description: string;
  bullets: string[];
}

const cards: DifferentCard[] = [
  {
    id: "precision-led-care",
    title: "Precision-Led Care",
    description:
      "Clinical accuracy backed by experienced specialists and reliable diagnostics.",
    bullets: [
      "Evidence-based evaluations",
      "Clear medical guidance",
      "Focus on long-term eye health",
    ],
  },
  {
    id: "technology-works-quietly",
    title: "Technology That Works Quietly",
    description:
      "Our tools support the process without making it feel clinical or overwhelming.",
    bullets: [
      "Advanced screening tools",
      "Early risk identification",
      "Comfortable, efficient testing",
    ],
  },
  {
    id: "comfort-you-can-feel",
    title: "Comfort You Can Feel",
    description:
      "A clinic experience designed to reduce stress and uncertainty.",
    bullets: [
      "Quiet, welcoming interiors",
      "Thoughtful appointment flow",
      "Calm communication at every step",
    ],
  },
];

const AboutWhyDifferentSection: React.FC = () => {
  return (
    <section
      id="why-different"
      aria-label="What Makes Eyeflora Truly Different"
      className="w-full py-10 sm:py-14 md:py-18 bg-white"
    >
      <div className="w-[calc(100%-24px)] sm:w-[calc(100%-40px)] xl:w-[calc(100%-60px)] 2xl:w-[calc(100%-256px)] max-w-[1400px] mx-auto">
        {/* Reusable Section Header */}
        <SectionTitle
          subtitle="Why Eyeflora"
          title="What Makes Eyeflora Truly Different"
          description="Eyeflora is designed around one simple idea: eye care should feel calm, clear, and unrushed. We combine clinical precision with genuine human care - so every decision feels informed and reassuring."
        />

        {/* Supporting Subtext Banner */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="bg-[#f4f7ee] rounded-[18px] sm:rounded-[24px] p-5 sm:p-7 md:p-8 mb-8 sm:mb-10 md:mb-12 border border-[#1b2b0d]/5 text-left"
        >
          <p className="font-primary text-[#1b2b0d] font-medium text-base sm:text-lg md:text-xl leading-relaxed">
            At Eyeflora, your vision is cared for with expertise, empathy, and
            long-term commitment because clear sight deserves thoughtful care.
          </p>
        </motion.div>

        {/* 3 Difference Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8 items-stretch">
          {cards.map((card, index) => (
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
              className="bg-[#f4f7ee] rounded-[22px] sm:rounded-[28px] md:rounded-[32px] p-6 sm:p-7 md:p-8 flex flex-col justify-between shadow-[0_8px_30px_rgba(27,43,13,0.04)] border border-[#1b2b0d]/5 group transition-all duration-300 hover:shadow-[0_16px_40px_rgba(27,43,13,0.08)]"
            >
              <div>
                {/* Title */}
                <h3 className="font-primary font-bold text-xl sm:text-2xl text-[#1b2b0d] mb-3 leading-snug break-words text-left">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="font-primary text-[#3e433a] text-sm sm:text-base leading-relaxed break-words text-left mb-6">
                  {card.description}
                </p>
              </div>

              {/* Bullet Points */}
              <ul className="space-y-2.5 pt-4 border-t border-[#1b2b0d]/10 w-full text-left">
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

export default AboutWhyDifferentSection;
