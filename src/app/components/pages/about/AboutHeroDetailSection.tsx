"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionTitle from "../../shared/SectionTitle";

const bulletPoints = [
  "Patient-first, personalised care",
  "Experienced and certified eye specialists",
  "Modern diagnostic and treatment technology",
  "Calm, welcoming clinical environment",
  "Long-term focus on eye health and wellness",
];

const AboutHeroDetailSection: React.FC = () => {
  return (
    <section
      id="about-detail"
      aria-label="About Eyeflora - Thoughtful Eye Care"
      className="w-full py-10 sm:py-14 md:py-18 bg-white"
    >
      <div className="w-[calc(100%-24px)] sm:w-[calc(100%-40px)] xl:w-[calc(100%-60px)] 2xl:w-[calc(100%-256px)] max-w-[1400px] mx-auto">
        {/* Reusable Section Header */}
        <SectionTitle
          subtitle="About Eyeflora"
          title="Thoughtful Eye Care, Designed Around You"
          description="At Eyeflora, we believe that great vision begins with understanding. Our approach to eye care combines advanced medical expertise with a calm, patient-focused experience inspired by nature."
        />

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center w-full min-w-0">
          {/* Left Column: Details, Bullets */}
          <div className="col-span-1 lg:col-span-6 flex flex-col items-start text-left space-y-5 sm:space-y-6 w-full min-w-0">
            {/* Descriptive Body Paragraphs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="space-y-3.5 sm:space-y-4 font-primary text-sm sm:text-base md:text-lg text-[#3e433a] leading-relaxed break-words"
            >
              <p>
                From routine eye examinations to advanced diagnostics and
                personalised treatment plans, we focus on accuracy, comfort, and
                long-term eye health.
              </p>
              <p>
                Every consultation is designed to be unhurried, transparent, and
                tailored to your unique vision needs.
              </p>
            </motion.div>

            {/* Feature Bullets with Eye Icons */}
            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.08, delayChildren: 0.1 },
                },
              }}
              className="space-y-3 pt-2 w-full"
            >
              {bulletPoints.map((item) => (
                <motion.li
                  key={item}
                  variants={{
                    hidden: { opacity: 0, x: -15 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-[20px] h-[20px] flex-shrink-0 flex items-center justify-center">
                    <Image
                      src="/images/eye-icon.svg"
                      alt=""
                      width={20}
                      height={18}
                      className="w-[18px] h-auto object-contain transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="font-primary text-[#1b2b0d] text-sm sm:text-base font-semibold leading-snug break-words">
                    {item}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          {/* Right Column: Autoplaying Looped Video Showcase */}
          <div className="col-span-1 lg:col-span-6 w-full min-w-0 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative w-full rounded-[22px] sm:rounded-[30px] md:rounded-[36px] overflow-hidden shadow-[0_16px_45px_rgba(27,43,13,0.08)] border border-[#1b2b0d]/8 bg-[#f4f7ee] aspect-[4/3] sm:aspect-[16/10] md:aspect-[16/11] lg:aspect-auto lg:h-[480px] xl:h-[530px]"
            >
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover"
                aria-label="About Eyeflora clinical examination video"
              >
                <source src="/about-hero.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHeroDetailSection;
