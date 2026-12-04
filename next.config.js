/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Plain <img> tags are used throughout, so the Image Optimization server is
  // not required — keeps `next start` simple on a self-hosted Node server.
  images: { unoptimized: true },
  // Don't fail production builds on lint warnings (e.g. next/no-img-element).
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
