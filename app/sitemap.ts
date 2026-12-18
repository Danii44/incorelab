import type { MetadataRoute } from "next";
import { projectsData } from "@/data/projects";
import { offerings } from "@/data/offerings";
import { guides } from "@/data/guides";
import { origin } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/", "/work", "/services", "/about", "/contact", "/privacy",
    "/shopify", "/shopify/redesign", "/shopify/review", "/shopify/free-shipping-calculator",
    "/blog", ...guides.map(guide => "/blog/" + guide.slug),
    ...offerings.map(item => "/our-services/" + item.slug),
    ...projectsData.map(project => "/work/" + project.slug),
  ].map(path => ({ url: origin + path }));
}
