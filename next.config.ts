import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // WebP only: AVIF encoding of large images is very slow on a cold cache
    // and was stalling full-screen photos. Sources are 1280px, so widths
    // above 1920 would only upscale — cap them.
    formats: ["image/webp"],
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920],
    imageSizes: [96, 128, 256, 384],
    qualities: [75, 85, 90],
  },
};

export default nextConfig;
