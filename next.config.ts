import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export', // Forces static HTML export
  basePath: '/portfolio-jules', // Matches your repository subpath
  assetPrefix: '/portfolio-jules/', // Ensures CSS/JS load correctly
  images: {
    unoptimized: true, // Required for static export compatibility
  },
};

export default nextConfig;
