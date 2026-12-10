import type { Metadata } from "next";
import "@/styles/blog.css";

export const metadata: Metadata = { title: "SkillSync Infinity Journal" };

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
