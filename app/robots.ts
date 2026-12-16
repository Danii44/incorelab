import type { MetadataRoute } from "next";
import { origin } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: ["*", "OAI-SearchBot", "Googlebot", "Bingbot", "PerplexityBot"],
      allow: "/", disallow: ["/api/", "/demos/", "/project-demos/"],
    },
    sitemap: origin + "/sitemap.xml",
  };
}
