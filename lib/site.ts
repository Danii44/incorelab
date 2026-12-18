import type { Metadata } from "next";
import { contactInfo } from "@/data/navigation";

export const origin = "https://www." + contactInfo.domain;
export const markets = ["United Arab Emirates", "United Kingdom", "United States", "Worldwide"];

export function pageMeta(path: string, title: string, description: string, image = "/images/service-web.webp"): Metadata {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, title, description, siteName: "Incorelab", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
