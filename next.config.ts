import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
  },
  // Otimizações de build
  compress: true,
  poweredByHeader: false,
  // Experimental features para melhor performance
  experimental: {
    optimizePackageImports: ['react-icons'],
  },
};

export default nextConfig;
