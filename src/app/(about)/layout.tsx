import type { Metadata, Viewport } from "next";
import "@/styles/about.css";
import { buildMetadata, baseViewport } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "We turn ambition into practical, AI-ready careers. Meet the SkillSync Infinity team, see how we teach and what we commit to every learner.",
  path: "/about",
  image: "about.jpg",
  imageAlt: "SkillSync Infinity: we turn ambition into practical, AI-ready careers",
  keywords: ["about SkillSync Infinity", "edtech team", "AI-ready careers"],
});

export const viewport: Viewport = baseViewport;

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
