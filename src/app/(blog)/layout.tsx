import Analytics from "@/components/shared/Analytics";
import type { Metadata, Viewport } from "next";
import "@/styles/blog.css";
import { buildMetadata, baseViewport } from "@/lib/seo";
import { preloadFonts } from "@/lib/preload-fonts";

export const metadata: Metadata = buildMetadata({
  title: "Careers, AI Tools & Marketing Guides | SkillSync Infinity",
  absoluteTitle: true,
  description:
    "Practical guides on careers, AI tools, performance marketing and entrepreneurship from the SkillSync Infinity team.",
  path: "/blog",
  image: "blog.jpg",
  imageAlt: "The SkillSync Infinity Journal: ideas worth putting to work",
  keywords: ["digital marketing guides", "AI tools for marketers", "career switch to digital marketing", "performance marketing"],
});

export const viewport: Viewport = baseViewport;

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  preloadFonts(["um-sans-500", "um-sans-600"]);
  return (
    <html lang="en-IN">
      <head>
        <noscript>
          <style>{"html:not(.ready) #footer{visibility:visible!important}img.art{opacity:1!important}"}</style>
        </noscript>
      </head>
      <body>{children}
        <Analytics />
      </body>
    </html>
  );
}
