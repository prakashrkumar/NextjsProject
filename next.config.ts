import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // use the current working directory as the Turbopack root
    root: process.cwd(),
  },
};

export default nextConfig;
