import type { MetadataRoute } from "next";
import { UPDATED } from "@/data/article-seo";
import { COURSES } from "@/data/courses";
import { POSTS } from "@/data/journal";
import { SITE_URL, isoDate } from "@/lib/site";

type Page = { path: string; priority: number; changeFrequency: "weekly" | "monthly"; lastModified: string };

/* Fixed dates, not the build date: lastModified should only move when the content does.
   After editing every course, move COURSES_CHANGED; after editing one, give it its own date in COURSE_CHANGED. An article's date comes from UPDATED in data/article-seo.ts. */
const COURSES_CHANGED = "2026-12-31";
const COURSE_CHANGED: Record<string, string> = { "ai-digital-marketer": "2026-12-29" };

const pages: Page[] = [
  { path: "/", priority: 1, changeFrequency: "monthly", lastModified: "2026-12-11" },
  { path: "/courses", priority: 0.9, changeFrequency: "weekly", lastModified: COURSES_CHANGED },
  { path: "/skill-sprints", priority: 0.8, changeFrequency: "monthly", lastModified: COURSES_CHANGED },
  { path: "/pay-after-placement", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-26" },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly", lastModified: "2026-12-26" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-11" },
  { path: "/contact", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/careers", priority: 0.6, changeFrequency: "monthly", lastModified: "2026-12-13" },
  { path: "/privacy", priority: 0.3, changeFrequency: "monthly", lastModified: "2026-12-23" },
  { path: "/terms", priority: 0.3, changeFrequency: "monthly", lastModified: "2026-12-14" },
  ...COURSES.map((c): Page => ({
    path: `/course/${c.slug}`,
    priority: c.kind === "program" ? 0.9 : 0.7,
    changeFrequency: "monthly",
    lastModified: COURSE_CHANGED[c.slug] ?? COURSES_CHANGED,
  })),
  ...POSTS.map((p): Page => ({
    path: `/blog/${p.slug}`,
    priority: 0.6,
    changeFrequency: "monthly",
    lastModified: isoDate(UPDATED[p.slug] ?? p.date),
  })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, ...rest }) => ({ url: `${SITE_URL}${path === "/" ? "" : path}`, ...rest }));
}
