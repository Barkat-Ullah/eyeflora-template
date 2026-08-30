"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TabContent {
  id: "mission" | "vision";
  tabLabel: string;
  title: string;
  description: string;
  videoSrc: string;
}

const tabData: Record<"mission" | "vision", TabContent> = {
  mission: {
    id: "mission",
    tabLabel: "Our mission",
    title: "Caring for Vision, Building Confidence",
    description:
      "At Eyeflora, we believe that great vision begins with understanding. Our approach to eye care combines advanced medical expertise with a calm, patient-focused experience inspired by nature.",
    videoSrc: "/aboutus/our-mission.mp4",
  },
  vision: {
    id: "vision",
    tabLabel: "Our vision",
    title: "Inspiring Clearer, Healthier Sight for Tomorrow",
    description:
      "Our vision is to empower individuals and families with thoughtful, accessible, and progressive eye care that enriches every moment of daily life.",
    videoSrc: "/aboutus/our-vision.mp4",
  },
};

const AboutMissionSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"mission" | "vision">("mission");
  const current = tabData[activeTab];

  return (
    <section
      id="about-mission-vision"
      aria-label="Eyeflora Mission & Vision"
      className="w-full py-10 sm:py-14 md:py-18 bg-white"
    >
      <div className="w-[calc(100%-24px)] sm:w-[calc(100%-40px)] xl:w-[calc(100%-60px)] 2xl:w-[calc(100%-256px)] max-w-[1400px] mx-auto">
        {/* Section Header with Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-end mb-8 sm:mb-10 md:mb-12 text-left w-full min-w-0">
          {/* Left Column: Tab Pills + Dynamic Title */}
          <div className="col-span-1 lg:col-span-6 flex flex-col items-start space-y-3 sm:space-y-4 w-full min-w-0">
            {/* Tab Switcher Pills */}
            <div className="inline-flex items-center gap-1.5 p-1 bg-[#f4f7ee] rounded-full border border-[#1b2b0d]/10 select-none">
              {(["mission", "vision"] as const).map((tabKey) => {
                const isActive = activeTab === tabKey;
                return (
                  <button
                    key={tabKey}
                    type="button"
                    onClick={() => setActiveTab(tabKey)}
                    className={`relative px-4 sm:px-5 py-1.5 sm:py-2 rounded-full font-primary text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "text-white shadow-xs"
                        : "text-[#1b2b0d] hover:text-[#1c3802]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeMissionTab"
                        className="absolute inset-0 bg-[#1c3802] rounded-full"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                      />
                    )}
                    <span className="relative z-10">
                      {tabData[tabKey].tabLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Dynamic Title */}
            <AnimatePresence mode="wait">
              <motion.h2
                key={current.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="font-primary text-2xl sm:text-3xl md:text-4xl lg:text-[44px] xl:text-[52px] font-bold text-[#1b2b0d] tracking-tight leading-[1.14] break-words w-full"
              >
                {current.title}
              </motion.h2>
            </AnimatePresence>
          </div>

          {/* Right Column: Dynamic Description */}
          <div className="col-span-1 lg:col-span-6 flex items-end w-full min-w-0">
            <AnimatePresence mode="wait">
              <motion.p
                key={current.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, delay: 0.05, ease: "easeOut" }}
                className="font-primary text-sm sm:text-base md:text-lg lg:text-xl font-normal text-[#3e433a] leading-relaxed break-words w-full"
              >
                {current.description}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        {/* Video Player Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative w-full rounded-[22px] sm:rounded-[32px] md:rounded-[40px] overflow-hidden shadow-[0_16px_45px_rgba(27,43,13,0.06)] border border-[#1b2b0d]/8 bg-[#f4f7ee]"
        >
          <div className="relative w-full h-[240px] sm:h-[340px] md:h-[420px] lg:h-[480px] xl:h-[540px]">
            <AnimatePresence mode="wait">
              <motion.video
                key={current.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover"
                aria-label={`${current.tabLabel} video`}
              >
                <source src={current.videoSrc} type="video/mp4" />
                Your browser does not support the video tag.
              </motion.video>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutMissionSection;
