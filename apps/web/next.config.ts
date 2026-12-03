import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // "Pedí tu video" was taken down on 2026-12-03: old links land on the gallery
  async redirects() {
    return [{ source: "/pedir/:path*", destination: "/", permanent: false }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
