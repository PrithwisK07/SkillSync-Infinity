import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The scroll/animation engines (GSAP timelines, WebGL, canvas) are ported 1:1 from the
  // original site and attach to the DOM imperatively once. Strict Mode's dev-only double
  // mount would run them twice, so it is switched off to keep behaviour identical.
  reactStrictMode: false,
  images: { unoptimized: true },
};

export default nextConfig;
