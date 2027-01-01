import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/blog";

export const dynamic = "force-static";

const base = "https://zentaralabs.com";
const redesignDate = new Date("2027-01-01");

export default function sitemap(): MetadataRoute.Sitemap {
  const articles: MetadataRoute.Sitemap = ARTICLES.map((a) => ({
    url: `${base}/blog/${a.slug}`,
    lastModified: new Date(a.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    { url: base, lastModified: redesignDate, changeFrequency: "weekly", priority: 1 },
    {
      url: `${base}/products/attend-xpress`,
      lastModified: redesignDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {url: `${base}/products/zentara-shikshya`, lastModified: redesignDate, changeFrequency: "weekly", priority: 0.9},
    {url: `${base}/getting-started`, lastModified: redesignDate, changeFrequency: "monthly", priority: 0.8},
    {
      url: `${base}/blog`,
      lastModified: redesignDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...articles,
    {
      url: `${base}/privacy`,
      lastModified: new Date("2026-06-03"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
