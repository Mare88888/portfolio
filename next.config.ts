import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Strict mode for catching bugs early
  reactStrictMode: true,

  // Modern image formats for performance
  images: {
    formats: ['image/avif', 'image/webp'],
  },

  // Built-in compression
  compress: true,
}

export default nextConfig
