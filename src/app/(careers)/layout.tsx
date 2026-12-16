import Analytics from "@/components/shared/Analytics";
import type { Metadata, Viewport } from "next";
import "@/styles/contact.css";
import "@/styles/careers.css";
import { buildMetadata, baseViewport } from "@/lib/seo";
import { preloadFonts } from "@/lib/preload-fonts";

export const metadata: Metadata = buildMetadata({
  title: "Careers",
  description:
    "Join SkillSync Infinity in Bengaluru: teaching, admissions, marketing, design, engineering, operations and internships. Apply online with your resume.",
  path: "/careers",
  image: "about.jpg",
  imageAlt: "Careers at SkillSync Infinity",
  keywords: ["SkillSync Infinity careers", "jobs at SkillSync", "edtech jobs Bengaluru", "digital marketing internship Bengaluru"],
});

export const viewport: Viewport = baseViewport;

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  preloadFonts(["um-sans-500", "um-sans-600", "anton-400"]);
  return (
    <html lang="en-IN">
      <body>{children}
        <Analytics />
      </body>
    </html>
  );
}
