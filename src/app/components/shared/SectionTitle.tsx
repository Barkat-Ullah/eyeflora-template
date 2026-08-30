"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface SectionTitleProps {
  subtitle: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  iconSrc?: string;
  className?: string;
  centered?: boolean;
  theme?: "light" | "dark";
}

const SectionTitle: React.FC<SectionTitleProps> = ({
  subtitle,
  title,
  description,
  iconSrc = "/images/sub-title-img.svg",
  className = "",
  centered = false,
  theme = "light",
}) => {
  const isDark = theme === "dark";

  if (centered) {
    return (
      <div
        className={`flex flex-col items-center text-center max-w-3xl mx-auto mb-10 sm:mb-12 md:mb-16 ${className}`}
      >
        {/* Subtitle Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex items-center gap-2 mb-3 sm:mb-4 select-none"
        >
          <Image
            src={iconSrc}
            alt=""
            width={24}
            height={24}
            className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
            aria-hidden="true"
          />
          <span
            className={`font-primary text-sm sm:text-base font-semibold tracking-wide ${
              isDark ? "text-[#9fec5a]" : "text-[#1b2b0d]"
            }`}
          >
            {subtitle}
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
          className={`font-primary text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-bold tracking-tight leading-[1.12] ${
            isDark ? "text-white" : "text-[#1b2b0d]"
          }`}
        >
          {title}
        </motion.h2>

        {/* Description (if provided) */}
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.2, ease: "easeOut" }}
            className={`font-primary text-base sm:text-lg md:text-xl font-normal leading-relaxed mt-4 sm:mt-5 max-w-2xl ${
              isDark ? "text-white/80" : "text-[#3e433a]"
            }`}
          >
            {description}
          </motion.p>
        )}
      </div>
    );
  }

  return (
    <div
      className={`grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 lg:gap-8 items-end mb-8 sm:mb-10 md:mb-14 xl:mb-16 text-left w-full min-w-0 ${className}`}
    >
      {/* Left Column: Subtitle + Main Heading */}
      <div className="col-span-1 lg:col-span-6 flex flex-col items-start space-y-2 sm:space-y-3 md:space-y-4 min-w-0 w-full">
        {/* Subtitle Badge with Flower Icon */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex items-center justify-start gap-2 select-none"
        >
          <Image
            src={iconSrc}
            alt=""
            width={24}
            height={24}
            className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 object-contain flex-shrink-0"
            aria-hidden="true"
          />
          <span
            className={`font-primary text-xs sm:text-sm md:text-base font-semibold tracking-wide ${
              isDark ? "text-[#9fec5a]" : "text-[#1b2b0d]"
            }`}
          >
            {subtitle}
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
          className={`font-primary text-2xl sm:text-3xl md:text-4xl lg:text-[44px] xl:text-[52px] font-bold tracking-tight leading-[1.14] break-words w-full ${
            isDark ? "text-white" : "text-[#1b2b0d]"
          }`}
        >
          {title}
        </motion.h2>
      </div>

      {/* Right Column: Description Paragraph */}
      {description && (
        <div className="col-span-1 lg:col-span-6 flex items-end min-w-0 w-full">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.15, ease: "easeOut" }}
            className={`font-primary text-sm sm:text-base md:text-lg lg:text-xl font-normal leading-relaxed break-words w-full ${
              isDark ? "text-white/80" : "text-[#3e433a]"
            }`}
          >
            {description}
          </motion.p>
        </div>
      )}
    </div>
  );
};

export default SectionTitle;
