"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionTitle from "../shared/SectionTitle";

interface BlogPost {
  id: string;
  image: string;
  alt: string;
  author: string;
  date: string;
  category: string;
  title: string;
  description: string;
  href: string;
}

const blogPosts: BlogPost[] = [
  {
    id: "blog-1",
    image:
      "/images/blog/Image (Expert Insights, Eye Health Advice & Vision Care Guidance).png",
    alt: "Young woman consulting with optometrist during eye checkup",
    author: "Dr. Oliver Bennett",
    date: "March 12, 2025",
    category: "Eye Health",
    title: "Expert Insights, Eye Health Advice & Vision Care Guidance",
    description:
      "Explore in-depth articles written by experienced eye care professionals, covering everything from daily vision habits to advanced eye health guidance.",
    href: "/blogs",
  },
  {
    id: "blog-2",
    image:
      "/images/blog/Image (How Screen Time Affects Your Eyes (And What You Can Do)).png",
    alt: "Woman with eye strain removing glasses while working at laptop",
    author: "Dr. James Whitmore",
    date: "February 28, 2025",
    category: "Digital Care",
    title: "How Screen Time Affects Your Eyes (And What You Can Do)",
    description:
      "An in-depth look at how screens affect your vision and expert-recommended strategies to keep your eyes comfortable in a digital world.",
    href: "/blogs",
  },
  {
    id: "blog-3",
    image:
      "/images/blog/Image (Understanding When and How Often You Should Schedule an Eye Examination).png",
    alt: "Senior man undergoing clinical visual acuity testing",
    author: "Dr. Amelia Thornton",
    date: "February 10, 2025",
    category: "Vision Tips",
    title: "Understanding When and How Often You Should Schedule an Eye",
    description:
      "Regular eye examinations are essential for early detection of vision changes and eye conditions. This guide explains when you should book an eye exam.",
    href: "/blogs",
  },
];

const BlogSection: React.FC = () => {
  return (
    <section
      id="blogs"
      aria-label="Eye Care Insights & Vision Tips"
      className="w-full py-10 sm:py-14 md:py-18 lg:py-22 xl:py-24 bg-white"
    >
      <div className="w-[calc(100%-24px)] sm:w-[calc(100%-40px)] xl:w-[calc(100%-60px)] 2xl:w-[calc(100%-256px)] max-w-[1400px] mx-auto">
        {/* Reusable Section Header */}
        <SectionTitle
          subtitle="Blogs"
          title="Eye Care Insights & Vision Tips"
          description="Stay informed with expert advice, eye health tips, and the latest insights to help you protect and improve your vision."
        />

        {/* 3-Column Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8 items-stretch">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.55,
                delay: index * 0.12,
                ease: "easeOut",
              }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="bg-[#f4f7ee] rounded-[22px] sm:rounded-[28px] md:rounded-[32px] p-5 sm:p-6 md:p-7 flex flex-col justify-between shadow-[0_8px_30px_rgba(27,43,13,0.04)] border border-[#1b2b0d]/5 group transition-all duration-300 hover:shadow-[0_16px_40px_rgba(27,43,13,0.08)]"
            >
              <div>
                {/* Blog Image */}
                <div className="relative w-full rounded-[16px] sm:rounded-[20px] overflow-hidden bg-white/60 mb-5">
                  <Image
                    src={post.image}
                    alt={post.alt}
                    width={411}
                    height={308}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 411px"
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Metadata */}
                <div className="flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-sm font-primary text-[#3e433a]/80 mb-3">
                  <span>{post.author}</span>
                  <span className="w-1 h-1 rounded-full bg-[#3e433a]/40" />
                  <span>{post.date}</span>
                  <span className="w-1 h-1 rounded-full bg-[#3e433a]/40" />
                  <span className="font-semibold text-[#1b2b0d]">
                    {post.category}
                  </span>
                </div>

                {/* Title & Description */}
                <div className="space-y-2.5 mb-5 text-left">
                  <h3 className="font-primary font-bold text-lg sm:text-xl md:text-[22px] text-[#1b2b0d] group-hover:text-[#1c3802] transition-colors duration-200 leading-snug break-words">
                    <Link href={post.href}>{post.title}</Link>
                  </h3>
                  <p className="font-primary text-[#3e433a] text-xs sm:text-sm md:text-[15px] leading-relaxed break-words line-clamp-3">
                    {post.description}
                  </p>
                </div>
              </div>

              {/* Read More Link */}
              <div className="pt-4 border-t border-[#1b2b0d]/10 text-left">
                <Link
                  href={post.href}
                  className="inline-flex items-center gap-1.5 font-primary font-semibold text-sm sm:text-base text-[#1b2b0d] hover:text-[#1c3802] transition-colors duration-200 group/link"
                >
                  <span className="underline underline-offset-4 decoration-2 decoration-[#1b2b0d]/30 group-hover/link:decoration-[#1c3802]">
                    Read More
                  </span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;