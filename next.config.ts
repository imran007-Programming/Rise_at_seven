import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "rise-atseven.transforms.svdcdn.com",
      },
    ],
  },
};

export default nextConfig;
