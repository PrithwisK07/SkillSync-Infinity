import Analytics from "@/components/shared/Analytics";
import type { Viewport } from "next";
import "@/styles/contact.css";
import "@/styles/legal.css";
import { baseViewport } from "@/lib/seo";
import { preloadFonts } from "@/lib/preload-fonts";

export const viewport: Viewport = baseViewport;

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  preloadFonts(["um-sans-500", "um-sans-600", "anton-400"]);
  return (
    <html lang="en-IN">
      <body>{children}
        <Analytics />
      </body>
    </html>
  );
}
