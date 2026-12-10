import type { Metadata } from "next";
import "@/styles/about.css";

export const metadata: Metadata = {
  title: "About SkillSync Infinity",
  description:
    "SkillSync Infinity is an AI-first career education company from Bengaluru. Live online programmes, taught by practitioners, proven through real projects.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="js">
      <body>{children}</body>
    </html>
  );
}
