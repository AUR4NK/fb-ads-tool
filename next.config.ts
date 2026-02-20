import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vercel automatically handles output, no need for standalone
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  experimental: {
    // Enable server actions for API routes
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
};

export default nextConfig;
