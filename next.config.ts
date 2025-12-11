import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  logging: {
    fetches: {
      fullUrl: true, // optionnel, pour voir l’URL complète
    },
  },
  devIndicators: false,
};

export default nextConfig;
