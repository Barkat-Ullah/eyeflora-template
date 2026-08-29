"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    // Simulate network request
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 900);
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="relative w-full bg-[#f4f7ee] pt-4 pb-16 sm:pb-20 md:pb-24 px-4 sm:px-6 lg:px-8 text-center"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Main Heading */}
        <motion.h2
          id="newsletter-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="font-primary text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold text-[#1c3802] tracking-tight leading-[1.15]"
        >
          Stay Informed. See Better.
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="font-primary text-[#3e433a] text-base sm:text-lg md:text-xl font-normal max-w-2xl mt-4 sm:mt-5 leading-relaxed"
        >
          Subscribe to our newsletter for expert eye care tips, vision health updates, and helpful reminders delivered straight to your inbox.
        </motion.p>

        {/* Newsletter Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          className="w-full max-w-md sm:max-w-lg mt-8 sm:mt-10"
        >
          {status === "success" ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white border border-[#9fec5a] rounded-full p-4 sm:p-5 flex items-center justify-center gap-3 shadow-sm text-[#1c3802]"
            >
              <CheckCircle2 className="w-6 h-6 text-[#1c3802] flex-shrink-0" />
              <p className="font-primary font-medium text-sm sm:text-base">
                Thank you for subscribing! Welcome to Eyeflora.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col items-center gap-4">
              {/* Input container */}
              <div className="w-full relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  placeholder="Enter your email address"
                  disabled={status === "loading"}
                  className="w-full px-6 sm:px-8 py-3.5 sm:py-4 bg-white text-[#1b2b0d] placeholder:text-[#3e433a]/60 text-base sm:text-lg font-primary rounded-full border border-[#1b2b0d]/10 focus:outline-none focus:ring-2 focus:ring-[#9fec5a] focus:border-transparent shadow-[0_2px_12px_rgba(27,43,13,0.04)] transition-all duration-200"
                  aria-label="Email address for newsletter"
                  required
                />
              </div>

              {/* Error feedback */}
              <AnimatePresence>
                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="flex items-center gap-1.5 text-red-600 text-sm font-medium"
                  >
                    <AlertCircle className="w-4 h-4" />
                    <span>{errorMessage}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Solid green Subscribe Button */}
              <motion.button
                type="submit"
                disabled={status === "loading"}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="relative group overflow-hidden inline-flex items-center justify-center px-8 sm:px-10 py-3 sm:py-3.5 text-base sm:text-lg font-semibold font-primary text-[#1b2b0d] bg-[#9fec5a] border border-[#9fec5a] rounded-full transition-all duration-300 hover:text-white hover:border-[#1b2b0d] shadow-sm hover:shadow-md cursor-pointer disabled:opacity-70"
              >
                {/* Dark green slide layer */}
                <span className="absolute inset-0 bg-[#1b2b0d] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out rounded-full" />

                <span className="relative z-10 flex items-center gap-2">
                  {status === "loading" ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Subscribing...</span>
                    </>
                  ) : (
                    <span>Subscribe Now</span>
                  )}
                </span>
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;
