import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["ngrok-free.app", "ngrok.io"],
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
      { protocol: "https", hostname: "www.actumma.com", pathname: "/**" },
      { protocol: "https", hostname: "placekitten.com", pathname: "/**" },
    ],
  },
};

export default nextConfig;
