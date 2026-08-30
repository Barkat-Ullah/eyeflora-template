import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 80, 85, 90, 95],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
