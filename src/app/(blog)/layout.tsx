import type { Metadata, Viewport } from "next";
import "@/styles/blog.css";
import { buildMetadata, baseViewport } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Journal: Careers, AI Tools & Performance Marketing",
  description:
    "Practical guides on careers, AI tools, performance marketing and entrepreneurship, written by the SkillSync Infinity team. Switch careers, run better ads, build with AI.",
  path: "/blog",
  image: "blog.jpg",
  imageAlt: "The SkillSync Infinity Journal: ideas worth putting to work",
  keywords: ["digital marketing guides", "AI tools for marketers", "career switch to digital marketing", "performance marketing"],
});

export const viewport: Viewport = baseViewport;

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
