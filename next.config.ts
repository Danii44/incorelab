import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  skipTrailingSlashRedirect: true,
  async redirects() {
    const legacy = [
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/our-services", destination: "/services", permanent: true },
      { source: "/portfolio", destination: "/work", permanent: true },
    ];
    return [
      ...legacy.flatMap(rule => [rule, { ...rule, source: rule.source + "/" }]),
      { source: "/:path+/", destination: "/:path+", permanent: true },
    ];
  },
  async headers() {
    const preview = process.env.CONTEXT && process.env.CONTEXT !== "production";
    return [{
      source: "/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      ...(!preview && { has: [{ type: "host" as const, value: ".*\\.netlify\\.app" }] }),
    }];
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "assets.mixkit.co",
      },
    ],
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
