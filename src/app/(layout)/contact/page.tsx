"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Send, CheckCircle2 } from "lucide-react";
import PageHeroBanner from "@/app/components/shared/PageHeroBanner";
import InfinitySlider from "@/app/components/InfinitySlider";
import NewsletterSection from "@/app/components/NewsletterSection";

interface ContactInfoItem {
  label: string;
  value: string;
  href?: string;
}

const contactInfoList: ContactInfoItem[] = [
  {
    label: "Email:",
    value: "care@eyeflora.com",
    href: "mailto:care@eyeflora.com",
  },
  {
    label: "Phone:",
    value: "+44 20 7946 0851",
    href: "tel:+442079460851",
  },
  {
    label: "Address:",
    value: "21 Bloomfield Road, Kensington, United Kingdom",
  },
  {
    label: "Customer Support:",
    value: "Monday - Saturday 9:00 AM - 6:00 PM",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate smooth submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        subject: "",
        message: "",
      });
    }, 1000);
  };

  return (
    <div className="w-full flex flex-col mt-4">
      {/* Global Page Hero Banner */}
      <PageHeroBanner
        title="Contact Us"
        imageSrc="/globalimages/contact.jpg"
        imageAlt="Contact Eyeflora eye care specialists"
      />

      {/* Main Contact Section */}
      <section
        id="contact-form-section"
        aria-label="Contact Eyeflora Form"
        className="w-full py-8 sm:py-12 md:py-16 bg-white"
      >
        <div className="w-[calc(100%-24px)] sm:w-[calc(100%-40px)] xl:w-[calc(100%-60px)] 2xl:w-[calc(100%-256px)] max-w-[1400px] mx-auto">
          {/* Section Header */}
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-8 sm:mb-12 space-y-3">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="font-primary text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-bold text-[#1b2b0d] tracking-tight leading-tight break-words"
            >
              We&apos;re Here to Care for Your Vision
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
              className="font-primary text-sm sm:text-base md:text-lg text-[#3e433a] leading-relaxed break-words"
            >
              Have a question or need expert guidance? Reach out to Eyeflora our
              team is ready to support your eye care needs with clarity and
              care.
            </motion.p>
          </div>

          {/* Interactive Form */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="max-w-2xl mx-auto w-full"
          >
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#f4f7ee] rounded-[24px] sm:rounded-[32px] p-8 sm:p-12 text-center space-y-4 border border-[#9fec5a]/40 shadow-sm"
              >
                <div className="w-14 h-14 rounded-full bg-[#9fec5a]/30 text-[#1c3802] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-primary font-bold text-2xl text-[#1b2b0d]">
                  Message Sent Successfully!
                </h3>
                <p className="font-primary text-[#3e433a] text-sm sm:text-base max-w-md mx-auto">
                  Thank you for reaching out to Eyeflora. Our vision care team
                  will review your message and respond shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 px-7 py-3 text-sm font-semibold font-primary text-[#1b2b0d] bg-[#9fec5a] rounded-full hover:bg-[#1b2b0d] hover:text-white transition-all duration-300"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                {/* Row 1: First Name & Last Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      placeholder="First name"
                      required
                      value={formData.firstName}
                      onChange={(e) =>
                        setFormData({ ...formData, firstName: e.target.value })
                      }
                      className="w-full bg-[#f4f7ee] border border-transparent focus:border-[#1b2b0d]/20 focus:bg-white rounded-[16px] sm:rounded-[20px] px-5 py-3.5 sm:py-4 text-[#1b2b0d] placeholder-[#3e433a]/60 text-sm sm:text-base outline-none transition-all duration-200"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="Last name"
                      required
                      value={formData.lastName}
                      onChange={(e) =>
                        setFormData({ ...formData, lastName: e.target.value })
                      }
                      className="w-full bg-[#f4f7ee] border border-transparent focus:border-[#1b2b0d]/20 focus:bg-white rounded-[16px] sm:rounded-[20px] px-5 py-3.5 sm:py-4 text-[#1b2b0d] placeholder-[#3e433a]/60 text-sm sm:text-base outline-none transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Row 2: Email Address */}
                <div>
                  <input
                    type="email"
                    placeholder="Email address"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full bg-[#f4f7ee] border border-transparent focus:border-[#1b2b0d]/20 focus:bg-white rounded-[16px] sm:rounded-[20px] px-5 py-3.5 sm:py-4 text-[#1b2b0d] placeholder-[#3e433a]/60 text-sm sm:text-base outline-none transition-all duration-200"
                  />
                </div>

                {/* Row 3: Subject Dropdown */}
                <div className="relative">
                  <select
                    required
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full bg-[#f4f7ee] border border-transparent focus:border-[#1b2b0d]/20 focus:bg-white rounded-[16px] sm:rounded-[20px] px-5 py-3.5 sm:py-4 text-[#1b2b0d] text-sm sm:text-base outline-none transition-all duration-200 appearance-none cursor-pointer pr-10"
                  >
                    <option value="" disabled>
                      Subject
                    </option>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Book an Eye Exam">Book an Eye Exam</option>
                    <option value="Online Consultation">
                      Online Consultation
                    </option>
                    <option value="Pediatric Eye Care">
                      Pediatric Eye Care
                    </option>
                    <option value="Feedback">Feedback</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#3e433a]/60 pointer-events-none" />
                </div>

                {/* Row 4: Message Textarea */}
                <div>
                  <textarea
                    rows={5}
                    placeholder="Message"
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full bg-[#f4f7ee] border border-transparent focus:border-[#1b2b0d]/20 focus:bg-white rounded-[16px] sm:rounded-[20px] px-5 py-3.5 sm:py-4 text-[#1b2b0d] placeholder-[#3e433a]/60 text-sm sm:text-base outline-none transition-all duration-200 resize-none"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-2 sm:pt-4 flex justify-center">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    disabled={isSubmitting}
                    className="relative group overflow-hidden inline-flex items-center justify-center gap-2 px-8 sm:px-10 py-3.5 sm:py-4 text-sm sm:text-base font-semibold font-primary text-[#1b2b0d] bg-[#9fec5a] border border-[#9fec5a] rounded-full transition-all duration-300 hover:text-white hover:border-[#1b2b0d] shadow-[0_6px_20px_rgba(159,236,90,0.3)] hover:shadow-lg cursor-pointer"
                  >
                    <span className="absolute inset-0 bg-[#1b2b0d] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out rounded-full" />
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {isSubmitting ? (
                        <span>Sending...</span>
                      ) : (
                        <>
                          Send Message
                          <Send className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </>
                      )}
                    </span>
                  </motion.button>
                </div>
              </form>
            )}
          </motion.div>

          {/* Bottom 4 Contact Information Cards */}
          <div className="bg-[#f4f7ee] rounded-[24px] sm:rounded-[32px] md:rounded-[36px] p-4 sm:p-6 md:p-8 mt-12 sm:mt-16 border border-[#1b2b0d]/5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {contactInfoList.map((info, idx) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: "easeOut",
                  }}
                  className="bg-white rounded-[18px] sm:rounded-[22px] p-5 sm:p-6 flex flex-col justify-center space-y-1.5 shadow-[0_4px_20px_rgba(27,43,13,0.03)] border border-[#1b2b0d]/5 hover:shadow-md transition-shadow"
                >
                  <h3 className="font-primary font-bold text-base sm:text-lg text-[#1b2b0d]">
                    {info.label}
                  </h3>
                  {info.href ? (
                    <a
                      href={info.href}
                      className="font-primary text-[#3e433a] text-xs sm:text-sm md:text-[15px] leading-relaxed break-words hover:text-[#1c3802] transition-colors"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="font-primary text-[#3e433a] text-xs sm:text-sm md:text-[15px] leading-relaxed break-words">
                      {info.value}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Shared Bottom Sections */}
      <InfinitySlider />
      <NewsletterSection />
    </div>
  );
}
