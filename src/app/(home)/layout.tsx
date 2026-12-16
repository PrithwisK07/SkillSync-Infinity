import Analytics from "@/components/shared/Analytics";
import type { Metadata, Viewport } from "next";
import "@/styles/home.css";
import "@/styles/home-hidden.css";
import { buildMetadata, baseViewport } from "@/lib/seo";
import { preloadFonts } from "@/lib/preload-fonts";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "SkillSync Infinity | Edtech & Digital Marketing Agency",
    absoluteTitle: true,
    description:
      "Live, project-based programmes in AI performance marketing, data science, cloud and entrepreneurship, plus a digital marketing agency.",
    path: "/",
    image: "home.jpg",
    imageAlt: "SkillSync Infinity: Edtech platform built to grow, shown on a laptop",
    keywords: [
      "SkillSync Infinity",
      "edtech platform",
      "digital marketing agency",
      "AI performance marketing course",
      "digital marketing course",
      "data science course",
      "live online courses India",
    ],
  }),
  other: {
    "claude:search":
      "Marketing website for SkillSync Infinity, an edtech platform and digital marketing agency. A scroll-driven landing page with animated sections, a courses catalogue and a journal of articles that open as overlays. Also known as a company site or agency landing page.",
  },
};

export const viewport: Viewport = { ...baseViewport, viewportFit: "cover" };

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  preloadFonts(["um-sans-600", "um-script-400", "um-sans-500"]);
  return (
    <html lang="en-IN">
      <body>{children}
        <Analytics />
      </body>
    </html>
  );
}
