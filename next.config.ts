import type { NextConfig } from "next";

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['images.unsplash.com'], // tambahkan domain untuk images
  },
}

module.exports = nextConfig
export default nextConfig;
