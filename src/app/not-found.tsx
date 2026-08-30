"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Home, ArrowUpRight, Search, Eye } from "lucide-react";
import Navbar from "./components/shared/Navbar";
import Footer from "./components/shared/Footer";

export default function NotFound() {
  return (
    <div className="w-full min-h-screen flex flex-col justify-between bg-white overflow-x-hidden">
      {/* Navbar Header */}
      <Navbar />

      {/* Main 404 Content */}
      <main className="flex-1 flex items-center justify-center pt-24 pb-12 sm:pt-28 sm:pb-16 md:pt-32 md:pb-20">
        <div className="w-[calc(100%-24px)] sm:w-[calc(100%-40px)] xl:w-[calc(100%-60px)] 2xl:w-[calc(100%-256px)] max-w-[1000px] mx-auto text-center">
          <div className="relative bg-[#f4f7ee] rounded-[24px] sm:rounded-[36px] md:rounded-[44px] px-5 sm:px-10 md:px-16 py-12 sm:py-16 md:py-20 border border-[#1b2b0d]/5 shadow-[0_16px_50px_rgba(27,43,13,0.05)] overflow-hidden">
            {/* Background Subtle Watermark */}
            <div className="absolute right-4 -bottom-10 opacity-5 pointer-events-none select-none">
              <Eye className="w-64 h-64 sm:w-96 sm:h-96 text-[#1b2b0d]" />
            </div>

            <div className="relative z-10 flex flex-col items-center max-w-xl mx-auto space-y-5 sm:space-y-6">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-[#1b2b0d]/10 shadow-xs select-none"
              >
                <Image
                  src="/images/sub-title-img.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="w-4 h-4 object-contain"
                  aria-hidden="true"
                />
                <span className="font-primary text-xs sm:text-sm font-semibold tracking-wide text-[#1b2b0d]">
                  Page Out of Focus
                </span>
              </motion.div>

              {/* Big 404 Number */}
              <motion.h1
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                className="font-primary text-7xl sm:text-8xl md:text-9xl font-extrabold text-[#1b2b0d] tracking-tight leading-none"
              >
                4<span className="text-[#9fec5a] drop-shadow-sm">0</span>4
              </motion.h1>

              {/* Headline & Description */}
              <div className="space-y-2.5 sm:space-y-3">
                <motion.h2
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
                  className="font-primary text-2xl sm:text-3xl md:text-4xl font-bold text-[#1b2b0d] leading-snug break-words"
                >
                  This Page is Out of Sight
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
                  className="font-primary text-sm sm:text-base md:text-lg text-[#3e433a] leading-relaxed break-words"
                >
                  The page you are looking for might have been moved, renamed, or
                  is temporarily blurry. Let&apos;s help you get your vision back
                  on track.
                </motion.p>
              </div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
                className="pt-2 flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto"
              >
                <Link
                  href="/"
                  className="relative group overflow-hidden inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 sm:px-8 py-3.5 text-sm sm:text-base font-semibold font-primary text-[#1b2b0d] bg-[#9fec5a] border border-[#9fec5a] rounded-full transition-all duration-300 hover:text-white hover:border-[#1b2b0d] shadow-sm hover:shadow-md cursor-pointer"
                >
                  <span className="absolute inset-0 bg-[#1b2b0d] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out rounded-full" />
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    <Home className="w-4 h-4" />
                    Back to Home
                  </span>
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto px-6 sm:px-7 py-3.5 text-sm sm:text-base font-semibold font-primary text-[#1b2b0d] bg-white border border-[#1b2b0d]/15 rounded-full transition-all duration-300 hover:bg-[#1b2b0d] hover:text-white hover:border-[#1b2b0d] shadow-xs"
                >
                  Contact Support
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </motion.div>

              {/* Quick Links Suggestions */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="pt-6 sm:pt-8 border-t border-[#1b2b0d]/10 w-full"
              >
                <p className="font-primary text-xs sm:text-sm text-[#3e433a]/80 mb-3">
                  Or explore our popular sections:
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm font-semibold font-primary">
                  <Link
                    href="/services"
                    className="px-3.5 py-1.5 rounded-full bg-white/70 hover:bg-[#9fec5a]/40 text-[#1b2b0d] transition-colors border border-[#1b2b0d]/5"
                  >
                    Our Services
                  </Link>
                  <Link
                    href="/aboutus"
                    className="px-3.5 py-1.5 rounded-full bg-white/70 hover:bg-[#9fec5a]/40 text-[#1b2b0d] transition-colors border border-[#1b2b0d]/5"
                  >
                    About Us
                  </Link>
                  <Link
                    href="/blogs"
                    className="px-3.5 py-1.5 rounded-full bg-white/70 hover:bg-[#9fec5a]/40 text-[#1b2b0d] transition-colors border border-[#1b2b0d]/5"
                  >
                    Vision Blogs
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
