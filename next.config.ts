import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Dev mode: proxy API calls to the bot
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://localhost:8000/api/:path*",
      },
    ];
  },
};

export default nextConfig;
