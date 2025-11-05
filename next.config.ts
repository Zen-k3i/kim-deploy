import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "i.pinimg.com",
      },
      {
        protocol: "http",
        hostname: "3.26.160.237",
        port: "9000",
      },
    ],
  },
  /* config options here */
  env: {
    NEXT_APIURL: "https://sqlyst-api.kshrd.app/api/v1",
  },
};

export default nextConfig;
