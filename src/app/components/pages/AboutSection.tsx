"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionTitle from "../shared/SectionTitle";

const bulletPoints: string[] = [
  "Patient-first, personalised care",
  "Experienced and certified eye specialists",
  "Modern diagnostic and treatment technology",
  "Calm, welcoming clinical environment",
  "Long-term focus on eye health and wellness",
];

const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      aria-label="About Eyeflora"
      className="w-full py-10 sm:py-14 md:py-18 lg:py-22 xl:py-24 bg-white"
    >
      <div className="w-[calc(100%-24px)] sm:w-[calc(100%-40px)] xl:w-[calc(100%-60px)] 2xl:w-[calc(100%-256px)] max-w-[1400px] mx-auto">
        {/* Reusable Section Header */}
        <SectionTitle
          subtitle="About Eyeflora"
          title="Thoughtful Eye Care, Designed Around You"
          description="At Eyeflora, we believe that great vision begins with understanding. Our approach to eye care combines advanced medical expertise with a calm, patient-focused experience inspired by nature."
        />

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 xl:gap-16 items-center w-full min-w-0">
          {/* Left Column: Details, Bullets, and CTA */}
          <div className="col-span-1 lg:col-span-6 flex flex-col items-start text-left space-y-5 sm:space-y-6 md:space-y-7 w-full min-w-0">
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
              className="space-y-2.5 sm:space-y-3.5 w-full pt-1"
            >
              {bulletPoints.map((point) => (
                <motion.li
                  key={point}
                  variants={{
                    hidden: { opacity: 0, x: -15 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  className="flex items-start justify-start gap-2.5 sm:gap-3 group"
                >
                  <div className="w-5 h-5 flex-shrink-0 flex items-center justify-center mt-0.5 sm:mt-1">
                    <Image
                      src="/images/eye-icon.svg"
                      alt=""
                      width={19}
                      height={17}
                      className="w-[18px] sm:w-[19px] h-auto object-contain transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="font-primary text-[#1b2b0d] text-sm sm:text-base md:text-lg font-medium leading-snug break-words">
                    {point}
                  </span>
                </motion.li>
              ))}
            </motion.ul>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
              className="pt-2 sm:pt-3 w-full sm:w-auto"
            >
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="w-full sm:w-auto"
              >
                <Link
                  href="/contact"
                  className="relative group overflow-hidden inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 sm:px-8 md:px-9 py-3 sm:py-3.5 md:py-4 text-sm sm:text-base md:text-lg font-semibold font-primary text-[#1b2b0d] bg-[#9fec5a] border border-[#9fec5a] rounded-full transition-all duration-300 hover:text-white hover:border-[#1b2b0d] shadow-sm hover:shadow-md cursor-pointer text-center"
                >
                  {/* Sliding Dark Green Background Layer on Hover */}
                  <span className="absolute inset-0 bg-[#1b2b0d] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out rounded-full" />

                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Book an Eye Check
                    <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Column: Autoplaying Looped Video Showcase */}
          <div className="col-span-1 lg:col-span-6 mt-2 lg:mt-0 w-full min-w-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative w-full rounded-[20px] sm:rounded-[28px] md:rounded-[36px] overflow-hidden shadow-[0_12px_36px_rgba(27,43,13,0.08)] border border-[#1b2b0d]/10 bg-[#f4f7ee] aspect-[4/3] sm:aspect-[16/10] md:aspect-[16/11] lg:aspect-auto lg:h-[480px] xl:h-[530px]"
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
                <source src="/home-about.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;