"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import SectionTitle from "../shared/SectionTitle";

interface ServiceItem {
  id: string;
  title: string;
  href: string;
}

const servicesList: ServiceItem[] = [
  {
    id: "vision-correction",
    title: "Vision Correction",
    href: "/services",
  },
  {
    id: "eye-health-screening",
    title: "Eye Health Screening",
    href: "/services",
  },
  {
    id: "pediatric-eye-care",
    title: "Pediatric Eye Care",
    href: "/services",
  },
  {
    id: "digital-eye-strain-care",
    title: "Digital Eye Strain Care",
    href: "/services",
  },
  {
    id: "dry-eye-treatment",
    title: "Dry Eye Treatment",
    href: "/services",
  },
  {
    id: "advanced-vision-diagnostics",
    title: "Advanced Vision Diagnostics",
    href: "/services",
  },
  {
    id: "vision-therapy-wellness",
    title: "Vision Therapy & Eye Wellness",
    href: "/services",
  },
];

const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      aria-label="Eyeflora Eye Care Services"
      className="w-full py-10 sm:py-14 md:py-18 lg:py-22 xl:py-24 bg-white"
    >
      <div className="w-[calc(100%-24px)] sm:w-[calc(100%-40px)] xl:w-[calc(100%-60px)] 2xl:w-[calc(100%-256px)] max-w-[1400px] mx-auto">
        {/* Reusable Section Header */}
        <SectionTitle
          subtitle="Services"
          title="Eye Care for Every Stage of Life"
          description="Eyeflora offers a full range of eye care services focused on accuracy, comfort, and long-term vision health delivered with a calm, patient-first approach."
        />

        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center w-full min-w-0">
          {/* Left Column: Clinical Slit-lamp Examination Visual */}
          <div className="col-span-1 lg:col-span-6 flex justify-center w-full min-w-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative w-full max-w-[580px] lg:max-w-none rounded-[20px] sm:rounded-[28px] md:rounded-[36px] overflow-hidden shadow-[0_16px_45px_rgba(27,43,13,0.08)] border border-[#1b2b0d]/8 bg-[#f4f7ee] group"
            >
              <Image
                src="/images/servicesection.png"
                alt="Patient undergoing accurate clinical slit-lamp eye examination"
                width={1449}
                height={1324}
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 650px"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>
          </div>

          {/* Right Column: Interactive Services List */}
          <div className="col-span-1 lg:col-span-6 w-full min-w-0">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.07, delayChildren: 0.1 },
                },
              }}
              className="flex flex-col divide-y divide-[#1b2b0d]/10 w-full min-w-0"
            >
              {servicesList.map((service) => (
                <motion.div
                  key={service.id}
                  variants={{
                    hidden: { opacity: 0, x: 20 },
                    visible: { opacity: 1, x: 0 },
                  }}
                >
                  <Link
                    href={service.href}
                    className="group flex items-center justify-between py-3.5 sm:py-4 md:py-4.5 lg:py-5 px-2 sm:px-4 rounded-xl sm:rounded-2xl transition-all duration-300 hover:bg-[#9fec5a]/15 hover:translate-x-1.5 select-none"
                  >
                    {/* Service Name */}
                    <span className="font-primary font-semibold text-base sm:text-lg md:text-xl lg:text-[22px] xl:text-[25px] text-[#1b2b0d] group-hover:text-[#1c3802] transition-colors duration-200 leading-snug break-words pr-3">
                      {service.title}
                    </span>

                    {/* Chevron Indicator */}
                    <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center text-[#3e433a]/60 group-hover:text-[#1c3802] group-hover:bg-[#9fec5a]/30 transition-all duration-300 flex-shrink-0">
                      <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;