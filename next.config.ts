import type { NextConfig } from "next";

/**
 * Static export for Cloudflare's free plan. Nothing here may need a Node
 * server at runtime: no API routes, server actions, proxy/middleware, ISR,
 * next.config headers/redirects, or default image optimization.
 * Security and cache headers live in public/_headers instead.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  experimental: {
    // The app has two root layouts (default language at "/", others at
    // "/{lang}/"), so the 404 page is defined once in app/global-not-found.tsx.
    globalNotFound: true,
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
