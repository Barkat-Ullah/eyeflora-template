"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

// CountUp component for number animation in the stats card
const AnimatedCounter = ({ target = 80 }: { target?: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1400;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  return <span>{count}</span>;
};

const HeroSection: React.FC = () => {
  return (
    <section
      aria-label="Eyeflora Hero Section"
      className="w-full mt-4 pt-2 pb-6 sm:pb-10 md:pb-12"
    >
      <div className="w-[calc(100%-24px)] sm:w-[calc(100%-40px)] xl:w-[calc(100%-60px)] 2xl:w-[calc(100%-256px)] max-w-[1400px] mx-auto">
        {/* Main Hero Card Container */}
        <div className="relative rounded-[24px] sm:rounded-[36px] md:rounded-[44px] overflow-hidden min-h-[540px] sm:min-h-[620px] md:min-h-[680px] lg:min-h-[720px] xl:min-h-[760px] flex items-center shadow-[0_16px_50px_rgba(27,43,13,0.12)] border border-[#1b2b0d]/10">
          {/* Background Hero Image */}
          <Image
            src="/images/herosectionimage.png"
            alt="Happy child with glasses - Eyeflora Gentle Eye Care"
            fill
            priority
            quality={95}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1400px"
            className="object-cover object-[78%_center] sm:object-[75%_center] md:object-center select-none pointer-events-none"
          />

          {/* Deep forest green gradient overlays for readability */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0d1e02]/95 via-[#0f2402]/85 md:via-[#0f2402]/65 to-[#0d1e02]/50 md:to-transparent pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0d1e02]/75 via-transparent to-transparent md:hidden pointer-events-none"
            aria-hidden="true"
          />

          {/* Foreground Content */}
          <div className="relative z-10 w-full px-4 sm:px-8 md:px-12 lg:px-14 xl:px-18 py-8 sm:py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="col-span-1 lg:col-span-7 xl:col-span-6 flex flex-col items-center md:items-start text-center md:text-left space-y-5 sm:space-y-7 md:space-y-9">
              {/* Top Pill Badge */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-1.5 sm:py-2 rounded-full bg-[#1b2b0d]/80 border border-[#9fec5a]/25 text-[#f4f7ee] text-xs sm:text-sm font-medium font-primary tracking-wide shadow-sm backdrop-blur-md select-none"
              >
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#9fec5a] animate-pulse" />
                <span>Advanced & Compassionate Eye Care</span>
              </motion.div>

              {/* Main Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                className="text-3xl md:text-5xl lg:text-[62px] xl:text-[74px] 2xl:text-[84px] font-bold font-primary text-white tracking-tight leading-[1.08] break-words"
              >
                Care That Helps <br />
                Your <span className="text-[#9fec5a]">Vision</span> <br />
                <span className="text-[#9fec5a]">Bloom</span>
              </motion.h1>

              {/* Subtitle / Paragraph */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                className="font-primary text-[#f4f7ee]/90 text-xs sm:text-sm md:text-base lg:text-lg font-normal leading-relaxed max-w-lg break-words"
              >
                Eyeflora provides gentle, expert eye care inspired by nature
                combining advanced vision solutions with a calm, patient first
                approach for lifelong clarity.
              </motion.p>

              {/* CTA Action Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                className="pt-1 w-full sm:w-auto"
              >
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="w-full sm:w-auto"
                >
                  <Link
                    href="/contact"
                    className="relative group overflow-hidden inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 sm:px-8 md:px-9 py-3 sm:py-3.5 md:py-4 text-sm sm:text-base md:text-lg font-semibold font-primary text-[#1b2b0d] bg-[#9fec5a] border border-[#9fec5a] rounded-full transition-all duration-300 hover:text-white hover:border-[#1b2b0d] shadow-[0_6px_20px_rgba(159,236,90,0.3)] hover:shadow-lg cursor-pointer"
                  >
                    {/* Dark green sliding hover layer */}
                    <span className="absolute inset-0 bg-[#1b2b0d] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out rounded-full" />

                    <span className="relative z-10 flex items-center justify-center gap-2">
                      Book an Eye Check
                      <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </motion.div>
              </motion.div>

              {/* Bottom Floating Stats Card */}
              <motion.div
                initial={{ opacity: 0, y: 25, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
                className="relative w-full max-w-[430px] rounded-2xl sm:rounded-[24px] bg-[#142903]/90 md:bg-[#112402]/85 backdrop-blur-md border border-[#9fec5a]/25 p-4 sm:p-5 md:p-6 shadow-[0_16px_36px_rgba(0,0,0,0.35)] overflow-hidden group hover:border-[#9fec5a]/40 transition-colors duration-300 text-left"
              >
                {/* Background decorative flower / eye watermark */}
                <div className="absolute -right-6 -bottom-6 w-36 h-36 opacity-10 pointer-events-none group-hover:opacity-15 transition-opacity duration-300">
                  <Image
                    src="/images/sub-title-img.svg"
                    alt=""
                    width={140}
                    height={140}
                    className="w-full h-full object-contain filter invert"
                  />
                </div>

                {/* Top Row: Count & Label */}
                <div className="flex items-center gap-3 sm:gap-4 w-full min-w-0">
                  <div className="flex-shrink-0 flex items-baseline">
                    <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold font-primary text-white tracking-tight leading-none">
                      <AnimatedCounter target={80} />K+
                    </h2>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-primary text-[#f4f7ee]/85 text-xs sm:text-sm leading-snug font-normal break-words">
                      Cured satisfied patients around the globe
                    </p>
                  </div>
                </div>

                {/* Bottom Row: Avatars + Medical Eye Icon */}
                <div className="mt-5 sm:mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                  {/* Overlapping Avatars inside Pill */}
                  <div className="bg-[#9fec5a]/15 border border-[#9fec5a]/30 px-2.5 py-1.5 rounded-full flex items-center shadow-inner">
                    <div className="flex items-center -space-x-2.5">
                      <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border-2 border-white shadow-sm">
                        <Image
                          src="/images/slider/cta-img-one.jpg"
                          alt="Eyeflora patient"
                          fill
                          sizes="36px"
                          className="object-cover"
                        />
                      </div>
                      <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border-2 border-white shadow-sm">
                        <Image
                          src="/images/slider/cta-img-two.jpg"
                          alt="Eyeflora patient"
                          fill
                          sizes="36px"
                          className="object-cover"
                        />
                      </div>
                      <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border-2 border-white shadow-sm">
                        <Image
                          src="/images/slider/cta-img-four.jpg"
                          alt="Eyeflora specialist"
                          fill
                          sizes="36px"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Medical Eye Icon with Plus Badge */}
                  <div className="flex items-center gap-1 text-[#9fec5a] pr-1">
                    <svg
                      className="w-10 h-10 drop-shadow-[0_2px_8px_rgba(159,236,90,0.3)] transition-transform duration-300 group-hover:scale-110"
                      viewBox="0 0 40 34"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      {/* Eye Shape */}
                      <path
                        d="M3.5 17C7.5 8.5 13.5 4.5 20 4.5C26.5 4.5 32.5 8.5 36.5 17C32.5 25.5 26.5 29.5 20 29.5C13.5 29.5 7.5 25.5 3.5 17Z"
                        stroke="#9fec5a"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {/* Center Pupil */}
                      <circle
                        cx="20"
                        cy="17"
                        r="5"
                        stroke="#9fec5a"
                        strokeWidth="2.2"
                      />
                      <circle cx="20" cy="17" r="2.2" fill="#9fec5a" />
                      {/* Medical Plus Badge at bottom-left corner */}
                      <circle
                        cx="9"
                        cy="24"
                        r="6"
                        fill="#142903"
                        stroke="#9fec5a"
                        strokeWidth="1.8"
                      />
                      <path
                        d="M9 21V27M6 24H12"
                        stroke="#9fec5a"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;