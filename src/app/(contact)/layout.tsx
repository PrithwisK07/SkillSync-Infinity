import Analytics from "@/components/shared/Analytics";
import type { Metadata, Viewport } from "next";
import "@/styles/contact.css";
import { buildMetadata, baseViewport } from "@/lib/seo";
import { preloadFonts } from "@/lib/preload-fonts";

export const metadata: Metadata = buildMetadata({
  title: "Contact & Admissions",
  description:
    "Book a free counselling call, ask about marketing for your business or discuss a partnership. Based in Bengaluru, we reply within one working day.",
  path: "/contact",
  image: "home.jpg",
  imageAlt: "Contact SkillSync Infinity",
  keywords: ["contact SkillSync Infinity", "free counselling call", "course admissions", "digital marketing agency Bengaluru"],
});

export const viewport: Viewport = baseViewport;

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  preloadFonts(["um-sans-500", "um-sans-600", "anton-400"]);
  return (
    <html lang="en-IN">
      <body>{children}
        <Analytics />
      </body>
    </html>
  );
}
