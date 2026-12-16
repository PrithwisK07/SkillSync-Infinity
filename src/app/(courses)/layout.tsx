import Analytics from "@/components/shared/Analytics";
import type { Metadata, Viewport } from "next";
import "@/styles/courses.css";
import { buildMetadata, baseViewport } from "@/lib/seo";
import { preloadFonts } from "@/lib/preload-fonts";

export const metadata: Metadata = buildMetadata({
  title: "AI Marketing, Data Science & Cloud Courses | SkillSync",
  absoluteTitle: true,
  description:
    "Live, project-based programmes and weekend sprints in AI marketing, data science, programming, cloud and design. See modules, tools and career roles.",
  path: "/courses",
  image: "courses.jpg",
  imageAlt: "SkillSync Infinity courses: learn it live, build it for real",
  keywords: ["online courses India", "AI performance marketing residency", "data science course", "weekend skill sprints"],
});

export const viewport: Viewport = baseViewport;

export default function CoursesLayout({ children }: { children: React.ReactNode }) {
  preloadFonts(["um-sans-500", "um-sans-600", "um-script-400"]);
  return (
    <html lang="en-IN">
      <head>
        <noscript>
          <style>{"html:not(.ready) #footer{visibility:visible!important}"}</style>
        </noscript>
      </head>
      <body>{children}
        <Analytics />
      </body>
    </html>
  );
}
