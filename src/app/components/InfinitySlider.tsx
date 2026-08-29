"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface SliderCard {
  id: string;
  image: string;
  alt: string;
  title: string;
  rotation?: string;
  translateY?: string;
  aspectClass?: string;
}

const sliderCards: SliderCard[] = [
  {
    id: "card-1",
    image: "/images/slider/cta-img-one.jpg",
    alt: "Optometrist performing slit lamp eye examination",
    title: "Slit Lamp Examination",
    rotation: "rotate-[-5deg]",
    translateY: "translate-y-4 md:translate-y-6",
  },
  {
    id: "card-2",
    image: "/images/slider/cta-img-two.jpg",
    alt: "Senior patient undergoing precision vision test",
    title: "Senior Vision Care",
    rotation: "rotate-[-2deg]",
    translateY: "translate-y-1 md:translate-y-2",
  },
  {
    id: "card-3",
    image: "/images/slider/cta-img-three.jpg",
    alt: "Young girl having trial lens eye checkup",
    title: "Pediatric Eye Checkup",
    rotation: "rotate-[0deg]",
    translateY: "-translate-y-2 md:-translate-y-4",
  },
  {
    id: "card-4",
    image: "/images/slider/cta-img-four.jpg",
    alt: "Specialist consulting young patient with medical ophthalmic device",
    title: "Clinical Diagnostics",
    rotation: "rotate-[3deg]",
    translateY: "translate-y-0 md:translate-y-1",
  },
  {
    id: "card-5",
    image: "/images/slider/cta-img-five.jpg",
    alt: "Patient trying on corrective trial prescription lenses",
    title: "Vision Correction Fitting",
    rotation: "rotate-[5deg]",
    translateY: "translate-y-3 md:translate-y-5",
  },
  {
    id: "card-6",
    image: "/images/slider/cta-img-six.jpg",
    alt: "Comprehensive eye health screening and checkup",
    title: "Comprehensive Screening",
    rotation: "rotate-[-3deg]",
    translateY: "translate-y-2 md:translate-y-3",
  },
  {
    id: "card-7",
    image: "/images/slider/choose-us-1.jpg",
    alt: "Personalized eye care consultation",
    title: "Personalized Care",
    rotation: "rotate-[-1deg]",
    translateY: "-translate-y-1 md:-translate-y-2",
  },
  {
    id: "card-8",
    image: "/images/slider/choose-us-2.jpg",
    alt: "Advanced technology eye diagnostics",
    title: "Advanced Technology",
    rotation: "rotate-[4deg]",
    translateY: "translate-y-2 md:translate-y-4",
  },
  {
    id: "card-9",
    image: "/images/slider/choose-us-3.jpg",
    alt: "Caring optometrist and patient interaction",
    title: "Gentle Eye Care",
    rotation: "rotate-[-4deg]",
    translateY: "translate-y-3 md:translate-y-5",
  },
];

const InfinitySlider: React.FC = () => {
  // Duplicate list twice to guarantee an uninterrupted, smooth infinite marquee
  const extendedCards = [...sliderCards, ...sliderCards];

  return (
    <section
      aria-label="Eye Care Gallery Showcase"
      className="relative w-full overflow-hidden pt-8 pb-4 sm:pt-12 sm:pb-6 md:pt-16 md:pb-8 bg-[#f4f7ee]"
    >
      {/* Subtle background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-[#9fec5a]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Infinite Scrolling Track */}
      <div className="relative w-full overflow-hidden py-6">
        <div className="animate-marquee flex items-center gap-5 sm:gap-6 md:gap-8 px-4 cursor-grab active:cursor-grabbing">
          {extendedCards.map((card, index) => (
            <motion.div
              key={`${card.id}-${index}`}
              whileHover={{
                scale: 1.05,
                rotate: 0,
                y: -6,
                zIndex: 20,
                transition: { duration: 0.3, ease: "easeOut" },
              }}
              className={`relative flex-shrink-0 w-[200px] h-[260px] sm:w-[240px] sm:h-[310px] md:w-[270px] md:h-[350px] lg:w-[290px] lg:h-[370px] rounded-[24px] sm:rounded-[28px] md:rounded-[32px] overflow-hidden shadow-[0_10px_30px_rgba(27,43,13,0.08)] border-2 border-white/80 transition-all duration-300 ${
                card.rotation || "rotate-0"
              } ${card.translateY || "translate-y-0"}`}
            >
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(max-width: 640px) 200px, (max-width: 768px) 240px, (max-width: 1024px) 270px, 290px"
                className="object-cover transition-transform duration-500 hover:scale-110"
                priority={index < 4}
              />

              {/* Gentle bottom gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1b2b0d]/40 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white text-xs sm:text-sm font-medium tracking-wide font-primary drop-shadow-md">
                  {card.title}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InfinitySlider;
