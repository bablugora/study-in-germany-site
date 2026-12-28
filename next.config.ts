
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "127.0.0.1",
    "192.168.1.29",
    "*.loca.lt",
  ],
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
