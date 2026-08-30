"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

// Social icon SVGs for crisp presentation
const FacebookIcon = () => (
  <svg
    className="w-4 h-4 fill-current"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const XIcon = () => (
  <svg
    className="w-3.5 h-3.5 fill-current"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const InstagramIcon = () => (
  <svg
    className="w-4 h-4 fill-current"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const YouTubeIcon = () => (
  <svg
    className="w-4 h-4 fill-current"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About us", href: "/about" },
  { name: "Our Services", href: "/services" },
  { name: "Blog", href: "/blogs" },
  { name: "Contact", href: "/contact" },
];

const serviceLinks = [
  { name: "Vision Correction", href: "/services#vision-correction" },
  { name: "Eye Health Screening", href: "/services#health-screening" },
  { name: "Pediatric Eye Care", href: "/services#pediatric-care" },
  { name: "Digital Eye Strain Care", href: "/services#digital-strain" },
  { name: "Dry Eye Treatment", href: "/services#dry-eye" },
  { name: "Advanced Vision Diagnostics", href: "/services#diagnostics" },
  { name: "Vision Therapy & Eye Wellness", href: "/services#wellness" },
];

const socialLinks = [
  { name: "Facebook", href: "https://facebook.com", icon: FacebookIcon },
  { name: "X", href: "https://x.com", icon: XIcon },
  { name: "Instagram", href: "https://instagram.com", icon: InstagramIcon },
  { name: "YouTube", href: "https://youtube.com", icon: YouTubeIcon },
];

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#f4f7ee] border-t border-[#1b2b0d]/10">
      {/* Top 4-Column Section */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 pt-12 pb-10 sm:pt-16 sm:pb-14 md:pt-20 md:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12">
          
          {/* Column 1: Brand (Span 4 on large screens) */}
          <div className="lg:col-span-4 flex flex-col space-y-6">
            <Link
              href="/"
              className="inline-block relative w-fit"
              aria-label="Eyeflora Home"
            >
              <Image
                src="/eyfloralogo.png"
                alt="Eyeflora Logo"
                width={170}
                height={44}
                className="h-8 sm:h-9 md:h-10 w-auto object-contain"
              />
            </Link>

            <p className="font-primary text-[#3e433a] text-base leading-relaxed max-w-sm">
              Eyeflora is a modern eye care clinic offering gentle, expert vision services. We care with a calm, patient-first approach to support lifelong eye health.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={`Visit our ${social.name} page`}
                    className="w-10 h-10 rounded-full bg-[#1b2b0d] text-white flex items-center justify-center transition-colors duration-300 hover:bg-[#9fec5a] hover:text-[#1b2b0d] shadow-sm cursor-pointer"
                  >
                    <Icon />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick links (Span 2 on large screens) */}
          <div className="lg:col-span-2 flex flex-col space-y-4">
            <h3 className="font-primary text-xl font-bold text-[#1b2b0d]">
              Quick links
            </h3>
            <ul className="space-y-3 font-primary text-base">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[#3e433a] hover:text-[#1c3802] transition-colors duration-200 inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services (Span 3 on large screens) */}
          <div className="lg:col-span-3 flex flex-col space-y-4">
            <h3 className="font-primary text-xl font-bold text-[#1b2b0d]">
              Services
            </h3>
            <ul className="space-y-3 font-primary text-base">
              {serviceLinks.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-[#3e433a] hover:text-[#1c3802] transition-colors duration-200 inline-block"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact info (Span 3 on large screens) */}
          <div className="lg:col-span-3 flex flex-col space-y-4">
            <h3 className="font-primary text-xl font-bold text-[#1b2b0d]">
              Contact info
            </h3>
            <div className="space-y-4 font-primary text-base">
              {/* Phone */}
              <div>
                <p className="font-bold text-[#1b2b0d]">Phone:</p>
                <a
                  href="tel:+00000000000"
                  className="text-[#3e433a] hover:text-[#1c3802] transition-colors duration-200"
                >
                  +00 00 000 0000
                </a>
              </div>

              {/* Email */}
              <div>
                <p className="font-bold text-[#1b2b0d]">Email:</p>
                <a
                  href="mailto:care@barkat.com"
                  className="text-[#3e433a] hover:text-[#1c3802] transition-colors duration-200"
                >
                  care@barkat.com
                </a>
              </div>

              {/* Address */}
              <div>
                <p className="font-bold text-[#1b2b0d]">Address:</p>
                <address className="not-italic text-[#3e433a] leading-relaxed">
                  21 Bloomfield Road, Kensington<br />
                  London, United Kingdom
                </address>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar with dark green background */}
      <div className="w-full bg-[#1b2b0d] text-white/90 py-5 sm:py-6 px-4 sm:px-8 lg:px-12 xl:px-16 border-t border-white/10">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs sm:text-sm md:text-base font-primary">
          {/* Copyright Branding */}
          <p className="text-white/80 text-center sm:text-left text-xs sm:text-sm md:text-base leading-relaxed">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-white">BarkatTOCodes</span>. All rights reserved.
          </p>

          {/* Policy Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 md:gap-x-8 gap-y-1.5 text-white/80 text-xs sm:text-sm md:text-base">
            <Link
              href="/terms"
              className="hover:text-[#9fec5a] transition-colors duration-200 whitespace-nowrap"
            >
              Terms of Service
            </Link>
            <Link
              href="/cookies"
              className="hover:text-[#9fec5a] transition-colors duration-200 whitespace-nowrap"
            >
              Cookies
            </Link>
            <Link
              href="/privacy"
              className="hover:text-[#9fec5a] transition-colors duration-200 whitespace-nowrap"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;