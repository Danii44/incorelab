import type { MetadataRoute } from "next";
import { projectsData } from "@/data/projects";
import { offerings } from "@/data/offerings";
import { origin } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/", "/work", "/services", "/about", "/contact", "/privacy",
    "/shopify", "/shopify/redesign", "/shopify/review",
    ...offerings.map(item => "/our-services/" + item.slug),
    ...projectsData.map(project => "/work/" + project.slug),
  ].map(path => ({ url: origin + path }));
}
