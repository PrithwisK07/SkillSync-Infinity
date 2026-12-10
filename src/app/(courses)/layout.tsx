import type { Metadata } from "next";
import "@/styles/courses.css";

export const metadata: Metadata = { title: "SkillSync Infinity Courses" };

export default function CoursesLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
