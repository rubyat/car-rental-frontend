import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.NODE_ENV === "production" ? "export" : undefined,
  trailingSlash: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "apicar.chaardik.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "webapps.mis.digital",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "webapps.mis.digital",
        pathname: "/**",
      },
    ],
    unoptimized: true,
  },
};

export default nextConfig;
