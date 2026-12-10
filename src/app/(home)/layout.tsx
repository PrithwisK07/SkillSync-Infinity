import type { Metadata, Viewport } from "next";
import "@/styles/home.css";

export const metadata: Metadata = {
  title: "SkillSync Infinity",
  other: {
    "claude:search":
      "Marketing website for SkillSync Infinity, an edtech platform and digital marketing agency. A scroll-driven landing page with animated sections, a courses catalogue and a journal of articles that open as overlays. Also known as a company site or agency landing page.",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
