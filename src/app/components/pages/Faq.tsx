"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowDown, ArrowUp } from "lucide-react";
import SectionTitle from "../shared/SectionTitle";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    id: "faq-1",
    question: "How often should I have an eye examination?",
    answer:
      "Most adults should have a comprehensive eye examination every one to two years. However, people with existing eye conditions, diabetes, or those who wear glasses or contact lenses may need more frequent checkups as recommended by their eye care professional.",
  },
  {
    id: "faq-2",
    question: "Do you offer online consultations?",
    answer:
      "Yes, we offer online consultations for selected eye concerns, follow-ups, and general guidance. Virtual visits allow you to speak with an eye specialist from the comfort of your home and determine if an in-person examination is needed.",
  },
  {
    id: "faq-3",
    question: "What happens during a comprehensive eye exam?",
    answer:
      "A comprehensive eye exam includes vision testing, eye muscle evaluation, eye pressure measurement, and a detailed examination of the internal and external structures of your eyes. This helps detect vision problems and early signs of eye diseases.",
  },
  {
    id: "faq-4",
    question: "Can children receive eye care services?",
    answer:
      "Yes, we provide specialized eye care services for children of all ages. Regular eye exams help detect vision problems early, ensuring proper visual development and supporting academic and daily activities.",
  },
  {
    id: "faq-5",
    question: "How do I book an appointment?",
    answer:
      "You can book an appointment through our website, by calling our clinic, or by visiting us in person. Our team will help you choose a convenient date and time and answer any questions you may have.",
  },
  {
    id: "faq-6",
    question: "Do you accept insurance or vision plans?",
    answer:
      "Yes, we accept a variety of insurance providers and vision plans. Coverage may vary depending on your provider, so we recommend contacting our team or your insurance company to confirm your benefits before your visit.",
  },
];

const Faq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="w-full py-10 sm:py-14 md:py-18 lg:py-22 xl:py-24 bg-white"
    >
      <div className="w-[calc(100%-24px)] sm:w-[calc(100%-40px)] xl:w-[calc(100%-60px)] 2xl:w-[calc(100%-256px)] max-w-[1400px] mx-auto">
        {/* Reusable Section Header */}
        <SectionTitle
          subtitle="FAQs"
          title="Frequently Asked Questions"
          description="Find quick, clear answers to common questions about our eye care services, appointments, and online consultations. If you need more help, our team is always here to support you."
        />

        {/* 2-Column Grid: Visual + Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-start w-full min-w-0">
          {/* Left Column: Clinical Doctor Image */}
          <div className="col-span-1 lg:col-span-5 flex justify-center w-full min-w-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative w-full max-w-[500px] lg:max-w-none rounded-[20px] sm:rounded-[28px] md:rounded-[36px] overflow-hidden shadow-[0_16px_45px_rgba(27,43,13,0.08)] border border-[#1b2b0d]/8 bg-[#f4f7ee] group"
            >
              <Image
                src="/images/faqsection.png"
                alt="Eyeflora specialist conducting an accurate eye exam"
                width={950}
                height={1253}
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 550px"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>
          </div>

          {/* Right Column: Interactive Accordion */}
          <div className="col-span-1 lg:col-span-7 flex flex-col space-y-3.5 sm:space-y-4 w-full min-w-0">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.08,
                    ease: "easeOut",
                  }}
                  className={`rounded-[18px] sm:rounded-[22px] transition-all duration-300 border ${
                    isOpen
                      ? "bg-[#f4f7ee] border-[#1b2b0d]/15 shadow-sm"
                      : "bg-[#f4f7ee]/60 border-[#1b2b0d]/8 hover:bg-[#f4f7ee] hover:border-[#1b2b0d]/15"
                  }`}
                >
                  {/* Accordion Header / Question Button */}
                  <button
                    type="button"
                    onClick={() => toggleAccordion(index)}
                    aria-expanded={isOpen}
                    className="w-full py-4 sm:py-5 px-5 sm:px-6 flex items-center justify-between gap-4 text-left select-none cursor-pointer focus:outline-none"
                  >
                    <span className="font-primary font-semibold text-base sm:text-lg md:text-[19px] text-[#1b2b0d] leading-snug break-words">
                      {faq.question}
                    </span>

                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                        isOpen
                          ? "bg-[#1b2b0d] text-white rotate-180"
                          : "bg-[#1b2b0d]/5 text-[#1b2b0d]"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {/* Accordion Body / Answer */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 pt-1 border-t border-[#1b2b0d]/10 text-left">
                          <p className="font-primary text-[#3e433a] text-sm sm:text-base leading-relaxed break-words">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;