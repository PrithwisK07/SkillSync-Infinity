import type { Metadata, Viewport } from "next";
import "@/styles/courses.css";
import { buildMetadata, baseViewport } from "@/lib/seo";
import { preloadFonts } from "@/lib/preload-fonts";

export const metadata: Metadata = buildMetadata({
  title: "Courses: AI Marketing, Data Science, Cloud & More",
  description:
    "Live, project-based programmes and weekend sprints in AI performance marketing, data science, programming, cloud, design and more. See outcomes, modules, tools and career roles for every course.",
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
      <body>{children}</body>
    </html>
  );
}
