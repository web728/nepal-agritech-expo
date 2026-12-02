import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";
import { sectors } from "@/content/sectors";

const lastModified = new Date("2026-11-27");

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/sectors", "/exhibit", "/visit", "/gallery", "/contact"];
  return [
    ...pages.map((p) => ({
      url: `${SITE_URL}${p}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : 0.8,
    })),
    ...sectors.map((s) => ({
      url: `${SITE_URL}/sectors/${s.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
