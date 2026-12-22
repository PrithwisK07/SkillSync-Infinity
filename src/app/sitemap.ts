import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Fixed dates: the content is static, so lastModified should only move when the content does.
const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly"; lastModified: string }[] = [
  { path: "/", priority: 1, changeFrequency: "monthly", lastModified: "2026-12-11" },
  { path: "/courses", priority: 0.9, changeFrequency: "weekly", lastModified: "2026-12-11" },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly", lastModified: "2026-12-11" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-11" },
  { path: "/contact", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/careers", priority: 0.6, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/privacy", priority: 0.3, changeFrequency: "monthly", lastModified: "2026-12-23" },
  { path: "/terms", priority: 0.3, changeFrequency: "monthly", lastModified: "2026-12-14" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, ...rest }) => ({ url: `${SITE_URL}${path === "/" ? "" : path}`, ...rest }));
}
