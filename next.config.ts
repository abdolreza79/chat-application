import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ky6yfe64uz.ufs.sh',

      },
    ],
  },
};

export default nextConfig;
