"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  Phone,
  Clock,
  MapPin,
  Sparkles,
} from "lucide-react";

interface NavItem {
  name: string;
  href: string;
}

const navLinks: NavItem[] = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/aboutus" },
  { name: "Services", href: "/services" },
  { name: "Blogs", href: "/blogs" },
];

const Navbar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Handle escape key to close menu
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    },
    [isOpen]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/" || pathname === "";
    }
    if (href === "/aboutus" || href === "/about") {
      return pathname === "/aboutus" || pathname === "/about";
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Floating Header Wrapper */}
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        id="navbar"
        className={`fixed top-3 sm:top-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-24px)] sm:w-[calc(100%-40px)] xl:w-[calc(100%-60px)] 2xl:w-[calc(100%-256px)] max-w-[1400px] bg-[#f4f7ee]/95 backdrop-blur-md border border-[#1b2b0d]/10 rounded-full transition-all duration-300 ${
          isScrolled
            ? "shadow-[0_12px_36px_rgba(27,43,13,0.14)] bg-[#f4f7ee]/98 border-[#1b2b0d]/15"
            : "shadow-[0_4px_20px_rgba(27,43,13,0.06)]"
        }`}
      >
        <div className="px-3 sm:px-6 md:px-7 py-2.5 sm:py-3 md:py-3.5 flex items-center justify-between w-full">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group relative z-10 select-none"
            aria-label="Eyeflora Home"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="relative flex items-center"
            >
              <Image
                src="/eyfloralogo.png"
                alt="Eyeflora"
                width={150}
                height={38}
                priority
                className="h-7 sm:h-8 md:h-9 w-auto object-contain"
              />
            </motion.div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-1 xl:gap-2"
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {navLinks.map((link, index) => {
              const active = isActive(link.href);
              const isHovered = hoveredIndex === index;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onMouseEnter={() => setHoveredIndex(index)}
                  className={`relative px-4 py-2 text-base xl:text-lg font-medium font-primary rounded-full transition-colors duration-300 ${
                    active
                      ? "text-[#1c3802] font-semibold"
                      : "text-[#1b2b0d]/80 hover:text-[#1c3802]"
                  }`}
                >
                  {/* Active / Hover Background Pill Animation */}
                  {isHovered && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      className="absolute inset-0 bg-[#9fec5a]/25 rounded-full z-0"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}

                  {/* Active Indicator dot */}
                  {active && !isHovered && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 bg-[#9fec5a]/15 rounded-full z-0 border border-[#9fec5a]/30"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}

                  <span className="relative z-10 flex items-center gap-1.5">
                    {link.name}
                    {active && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9fec5a] inline-block" />
                    )}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Right Action & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            {/* Desktop Contact CTA Button */}
            <div className="hidden md:block">
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Link
                  href="/contact"
                  className="relative group overflow-hidden inline-flex items-center justify-center gap-2 px-6 sm:px-7 md:px-8 py-2.5 sm:py-3 text-sm md:text-base font-semibold font-primary text-[#1b2b0d] bg-[#9fec5a] border border-[#9fec5a] rounded-full transition-all duration-300 hover:text-white hover:border-[#1b2b0d] shadow-sm hover:shadow-md cursor-pointer"
                >
                  {/* Sliding Dark Green Background Layer on Hover */}
                  <span className="absolute inset-0 bg-[#1b2b0d] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out rounded-full" />

                  <span className="relative z-10 flex items-center gap-1.5">
                    Contact Us
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </motion.div>
            </div>

            {/* Mobile Hamburger Toggle Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              id="mobile-menu-btn"
              type="button"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
              className="lg:hidden w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-[#1b2b0d]/5 hover:bg-[#9fec5a]/30 text-[#1b2b0d] transition-colors focus:outline-none focus:ring-2 focus:ring-[#9fec5a]/50"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-5 h-5 sm:w-6 sm:h-6" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Navigation with Framer Motion AnimatePresence */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-[#1b2b0d]/40 backdrop-blur-sm"
              aria-hidden="true"
            />

            {/* Slide-out Drawer Panel */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed top-0 right-0 bottom-0 w-[85%] sm:w-[380px] max-w-full bg-[#f4f7ee] shadow-2xl z-50 p-6 sm:p-7 flex flex-col justify-between overflow-y-auto rounded-l-3xl border-l border-[#1b2b0d]/10"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              {/* Drawer Top / Header */}
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#1b2b0d]/10">
                  <Link
                    href="/"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-2"
                  >
                    <Image
                      src="/eyfloralogo.png"
                      alt="Eyeflora Logo"
                      width={130}
                      height={34}
                      priority
                      loading="eager"
                      className="h-7 w-auto object-contain"
                    />
                  </Link>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsOpen(false)}
                    aria-label="Close menu"
                    className="p-2 rounded-full border border-[#1b2b0d]/20 text-[#1b2b0d] hover:bg-[#1b2b0d] hover:text-white transition-colors duration-200"
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
                </div>

                {/* Staggered Navigation Links */}
                <motion.ul
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: {
                        staggerChildren: 0.08,
                        delayChildren: 0.1,
                      },
                    },
                  }}
                  className="mt-6 flex flex-col gap-2"
                >
                  {navLinks.map((link) => {
                    const active = isActive(link.href);
                    return (
                      <motion.li
                        key={link.name}
                        variants={{
                          hidden: { opacity: 0, x: 20 },
                          visible: { opacity: 1, x: 0 },
                        }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setIsOpen(false)}
                          className={`group flex items-center justify-between px-4 py-3 rounded-2xl font-primary text-lg font-medium transition-all duration-200 ${
                            active
                              ? "bg-[#9fec5a]/30 text-[#1c3802] font-semibold"
                              : "text-[#1b2b0d]/90 hover:bg-[#1b2b0d]/5 hover:text-[#1c3802]"
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            {active && (
                              <span className="w-2 h-2 rounded-full bg-[#1c3802]" />
                            )}
                            {link.name}
                          </span>
                          <ArrowUpRight
                            className={`w-4 h-4 transition-transform duration-200 ${
                              active
                                ? "text-[#1c3802] opacity-100"
                                : "text-[#1b2b0d]/40 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            }`}
                          />
                        </Link>
                      </motion.li>
                    );
                  })}
                </motion.ul>
              </div>

              {/* Drawer Bottom Details & CTA */}
              <div className="pt-6 border-t border-[#1b2b0d]/10 mt-6 space-y-6">
                {/* Contact Us Button */}
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-full font-primary font-semibold text-base bg-[#9fec5a] text-[#1b2b0d] hover:bg-[#1b2b0d] hover:text-white transition-all duration-300 shadow-md group"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                {/* Quick Clinic Info */}
                <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-[#1b2b0d]/5 space-y-2.5 text-xs text-[#3e433a]">
                  <div className="flex items-center gap-2.5 font-medium text-[#1b2b0d]">
                    <Sparkles className="w-3.5 h-3.5 text-[#62a400]" />
                    <span>Gentle & Compassionate Eye Care</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-3.5 h-3.5 text-[#1b2b0d]/60" />
                    <span>Mon - Sat: 9:00 AM - 7:00 PM</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-3.5 h-3.5 text-[#1b2b0d]/60" />
                    <span>+1 (555) 234-5678</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-3.5 h-3.5 text-[#1b2b0d]/60" />
                    <span>123 Vision Way, Suite 400</span>
                  </div>
                </div>

                {/* Copyright / Tag */}
                <p className="text-center text-[11px] text-[#3e433a]/60">
                  © {new Date().getFullYear()} Eyeflora Eye Clinic. All rights reserved.
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;