"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionTitle from "../../shared/SectionTitle";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}

const teamMembers: TeamMember[] = [
  {
    id: "dr-emily-carter",
    name: "Dr. Emily Carter",
    role: "Lead Optometrist",
    image: "/images/team/doctor-1.jpg",
  },
  {
    id: "dr-oliver-bennett",
    name: "Dr. Oliver Bennett",
    role: "Senior Ophthalmologist",
    image: "/images/team/doctor-2.jpg",
  },
  {
    id: "dr-james-carter",
    name: "Dr. James Carter",
    role: "Pediatric Eye Specialist",
    image: "/images/team/doctor-3.jpg",
  },
  {
    id: "dr-amelia-thornton",
    name: "Dr. Amelia Thornton",
    role: "Vision Therapy Specialist",
    image: "/images/team/doctor-4.png",
  },
];

const AboutTeamSection: React.FC = () => {
  return (
    <section
      id="expert-team"
      aria-label="Experts Dedicated to Your Vision"
      className="w-full py-10 sm:py-14 md:py-18 bg-white"
    >
      <div className="w-[calc(100%-24px)] sm:w-[calc(100%-40px)] xl:w-[calc(100%-60px)] 2xl:w-[calc(100%-256px)] max-w-[1400px] mx-auto">
        {/* Reusable Section Header */}
        <SectionTitle
          subtitle="Our expert team"
          title="Experts Dedicated to Your Vision"
          description="Our team of experienced eye care professionals is committed to providing precise, compassionate, and personalised care. Each specialist brings deep clinical expertise and a patient-first mindset to ensure you feel confident of your eye care journey."
        />

        {/* 4-Doctor Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-7 items-stretch">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="bg-[#f4f7ee] rounded-[22px] sm:rounded-[28px] md:rounded-[32px] p-3.5 sm:p-4 md:p-5 flex flex-col justify-between shadow-[0_8px_30px_rgba(27,43,13,0.04)] border border-[#1b2b0d]/5 group transition-all duration-300 hover:shadow-[0_16px_40px_rgba(27,43,13,0.08)]"
            >
              {/* Doctor Portrait Container */}
              <div className="relative w-full aspect-[4/4] rounded-[18px] sm:rounded-[22px] overflow-hidden bg-[#1c3802] mb-4 sm:mb-5">
                <Image
                  src={member.image}
                  alt={`${member.name} - ${member.role}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Doctor Details Badge */}
              <div className="bg-white rounded-[16px] sm:rounded-[20px] p-4 text-center border border-[#1b2b0d]/5 shadow-xs space-y-1">
                <h3 className="font-primary font-bold text-base sm:text-lg text-[#1b2b0d] leading-snug">
                  {member.name}
                </h3>
                <p className="font-primary text-xs sm:text-sm font-medium text-[#3e433a]/80">
                  {member.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutTeamSection;
