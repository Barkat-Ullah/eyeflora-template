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
      className="w-full py-12 sm:py-16 md:py-20 lg:py-24 bg-white"
    >
      <div className="w-[calc(100%-28px)] sm:w-[calc(100%-40px)] xl:w-[calc(100%-60px)] 2xl:w-[calc(100%-256px)] max-w-[1400px] mx-auto">
        {/* Reusable Section Header */}
        <SectionTitle
          subtitle="About Eyeflora"
          title="Thoughtful Eye Care, Designed Around You"
          description="At Eyeflora, we believe that great vision begins with understanding. Our approach to eye care combines advanced medical expertise with a calm, patient-focused experience inspired by nature."
        />

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
          {/* Left Column: Details, Bullets, and CTA */}
          <div className="col-span-12 lg:col-span-6 flex flex-col items-center md:items-start text-center md:text-left space-y-6 sm:space-y-7">
            {/* Descriptive Body Paragraphs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="space-y-4 font-primary text-base sm:text-lg text-[#3e433a] leading-relaxed"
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
              className="space-y-3 sm:space-y-3.5 w-full pt-1"
            >
              {bulletPoints.map((point) => (
                <motion.li
                  key={point}
                  variants={{
                    hidden: { opacity: 0, x: -15 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  className="flex items-center justify-center md:justify-start gap-3 group"
                >
                  <div className="w-5 h-5 flex-shrink-0 flex items-center justify-center">
                    <Image
                      src="/images/eye-icon.svg"
                      alt=""
                      width={19}
                      height={17}
                      className="w-[19px] h-[17px] object-contain transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="font-primary text-[#1b2b0d] text-base sm:text-lg font-medium leading-snug">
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
              className="pt-2 sm:pt-3"
            >
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Link
                  href="/contact"
                  className="relative group overflow-hidden inline-flex items-center justify-center gap-2 px-7 sm:px-9 py-3.5 sm:py-4 text-base sm:text-lg font-semibold font-primary text-[#1b2b0d] bg-[#9fec5a] border border-[#9fec5a] rounded-full transition-all duration-300 hover:text-white hover:border-[#1b2b0d] shadow-sm hover:shadow-md cursor-pointer"
                >
                  {/* Sliding Dark Green Background Layer on Hover */}
                  <span className="absolute inset-0 bg-[#1b2b0d] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out rounded-full" />

                  <span className="relative z-10 flex items-center gap-2">
                    Book an Eye Check
                    <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Column: Autoplaying Looped Video Showcase */}
          <div className="col-span-12 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative w-full rounded-[24px] sm:rounded-[32px] md:rounded-[36px] overflow-hidden shadow-[0_16px_45px_rgba(27,43,13,0.09)] border border-[#1b2b0d]/10 bg-[#f4f7ee] aspect-[4/3] sm:aspect-[16/11] lg:aspect-auto lg:h-[480px] xl:h-[530px]"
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