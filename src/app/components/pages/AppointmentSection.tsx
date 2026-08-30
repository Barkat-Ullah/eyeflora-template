"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const leftImages = [
  {
    src: "/images/appointment/Image (Eye care).png",
    alt: "Patient receiving trial prescription lenses in modern clinic",
  },
  {
    src: "/images/appointment/Image (Eye care) (1).png",
    alt: "Pediatric eye examination for young student",
  },
  {
    src: "/images/appointment/Image (Eye care) (2).png",
    alt: "Doctor checking young boy's vision with clinical diagnostic equipment",
  },
];

const rightImages = [
  {
    src: "/images/appointment/Image (Eye care) (3).png",
    alt: "Optometrist fitting trial lens frame for teenage patient",
  },
  {
    src: "/images/appointment/Image (Eye care)_margin.png",
    alt: "Comprehensive vision screening procedure",
  },
  {
    src: "/images/appointment/Image (Eye care)_margin (1).png",
    alt: "Gentle eye care specialist consulting pediatric patient",
  },
];

const AppointmentSection: React.FC = () => {
  return (
    <section
      id="appointment"
      aria-label="Book Your Eye Check Today"
      className="w-full py-10 sm:py-14 md:py-18 lg:py-22 xl:py-24 bg-white"
    >
      <div className="w-[calc(100%-24px)] sm:w-[calc(100%-40px)] xl:w-[calc(100%-60px)] 2xl:w-[calc(100%-256px)] max-w-[1400px] mx-auto">
        {/* Full-width CTA Card Container */}
        <div className="relative bg-[#f4f7ee] rounded-[22px] sm:rounded-[32px] md:rounded-[40px] px-4 sm:px-8 md:px-12 py-8 sm:py-14 md:py-16 lg:py-20 border border-[#1b2b0d]/5 shadow-[0_12px_40px_rgba(27,43,13,0.04)] overflow-hidden w-full min-w-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center w-full min-w-0">
            {/* Left Column: 3 Stacked Images (Hidden on small mobile, visible sm+) */}
            <div className="hidden sm:flex lg:col-span-3 flex-row lg:flex-col items-center justify-center gap-3 sm:gap-4 order-2 lg:order-1 w-full min-w-0">
              {leftImages.map((img, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: "easeOut",
                  }}
                  whileHover={{ scale: 1.05, transition: { duration: 0.25 } }}
                  className="relative w-full max-w-[193px] h-[100px] sm:h-[110px] md:h-[120px] rounded-[14px] sm:rounded-[18px] overflow-hidden shadow-sm border border-white/80 group"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="193px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </motion.div>
              ))}
            </div>

            {/* Center Column: Main Call-To-Action Heading & Button */}
            <div className="col-span-1 lg:col-span-6 flex flex-col items-center text-center space-y-3.5 sm:space-y-6 order-1 lg:order-2 w-full min-w-0">
              {/* Title */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="font-primary text-2xl sm:text-3xl md:text-4xl lg:text-[46px] xl:text-[52px] font-bold text-[#1b2b0d] tracking-tight leading-[1.15] break-words w-full"
              >
                Book Your Eye Check Today
              </motion.h2>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
                className="font-primary text-xs sm:text-base md:text-lg text-[#3e433a] leading-relaxed max-w-lg break-words w-full"
              >
                Your vision deserves expert care. Schedule an appointment with
                Eyeflora and experience gentle, personalized eye care.
              </motion.p>

              {/* Action Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.2, ease: "easeOut" }}
                className="pt-1 sm:pt-4 w-full sm:w-auto"
              >
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="w-full sm:w-auto"
                >
                  <Link
                    href="/contact"
                    className="relative group overflow-hidden inline-flex items-center justify-center gap-1.5 sm:gap-2 w-full sm:w-auto px-5 sm:px-9 py-3 sm:py-4 text-sm sm:text-base md:text-lg font-semibold font-primary text-[#1b2b0d] bg-[#9fec5a] border border-[#9fec5a] rounded-full transition-all duration-300 hover:text-white hover:border-[#1b2b0d] shadow-[0_6px_20px_rgba(159,236,90,0.3)] hover:shadow-lg cursor-pointer text-center"
                  >
                    {/* Dark green sliding hover layer */}
                    <span className="absolute inset-0 bg-[#1b2b0d] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out rounded-full" />

                    <span className="relative z-10 flex items-center justify-center gap-1.5 sm:gap-2">
                      Book an Appointment
                      <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </motion.div>
              </motion.div>
            </div>

            {/* Right Column: 3 Stacked Images (Hidden on small mobile, visible sm+) */}
            <div className="hidden sm:flex lg:col-span-3 flex-row lg:flex-col items-center justify-center gap-3 sm:gap-4 order-3 w-full min-w-0">
              {rightImages.map((img, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: "easeOut",
                  }}
                  whileHover={{ scale: 1.05, transition: { duration: 0.25 } }}
                  className="relative w-full max-w-[193px] h-[100px] sm:h-[110px] md:h-[120px] rounded-[14px] sm:rounded-[18px] overflow-hidden shadow-sm border border-white/80 group"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="193px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentSection;