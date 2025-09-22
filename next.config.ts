import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  // Disable dev tools in production
  productionBrowserSourceMaps: false,
  // Additional configuration to minimize dev indicators
  poweredByHeader: false,
};

export default nextConfig;
