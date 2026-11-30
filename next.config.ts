import type { NextConfig } from 'next';
import path from 'node:path';

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  images: {
    // Disable Vercel's paid image optimization pipeline.
    // Images are already WebP and correctly sized — no CDN processing needed.
    unoptimized: true,
  },
};

export default nextConfig;
