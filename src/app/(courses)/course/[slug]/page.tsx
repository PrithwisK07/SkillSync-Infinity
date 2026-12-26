import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CourseShell from "@/components/courses/CourseShell";
import { COURSES, type Course } from "@/data/courses";
import { courseBySlug, detailHtml } from "@/lib/courses/template";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbs, coursePage, faqPage, organization } from "@/lib/structured-data";

type Props = { params: Promise<{ slug: string }> };

// Every course is built ahead; any other address is a 404. Rebuilt hourly so a "next batch" date drops off once it has passed.
export const dynamicParams = false;
export const revalidate = 3600;
export const generateStaticParams = () => COURSES.map(({ slug }) => ({ slug }));

const bySlug = (slug: string) => COURSES.find((c) => c.slug === slug) ?? notFound();

const TITLES: Record<string, string> = {
  "digital-marketing-ai": "AI Performance Marketing Residency: 16 Weeks Live",
  "ai-digital-marketer": "AI Digital Marketer: 8-Week Live Online Course",
};
const titleOf = (c: Course) => TITLES[c.slug] ?? `${c.title} ${c.kind === "sprint" ? "Weekend Course" : `Course: ${c.hours}, Live Online`}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = bySlug((await params).slug);
  const fee = c.feeNum ? `Fee: ${c.fee.replace(/^From/, "from")}.` : "Fee on enquiry.";
  return buildMetadata({
    title: c.page?.title ?? titleOf(c),
    absoluteTitle: !!c.page, // long enough without the company name
    description: c.page?.description ?? `${c.tag} ${c.fmt.startsWith("Live online on weekends") ? "Live online on weekends" : "Live online"}, ${c.hours}. ${fee}`,
    path: `/course/${c.slug}`,
    image: "courses.jpg",
    imageAlt: "SkillSync Infinity courses: learn it live, build it for real",
    keywords: [],
  });
}

export default async function CoursePage({ params }: Props) {
  const c = bySlug((await params).slug);
  return (
    <CourseShell
      dock
      html={detailHtml(courseBySlug(c.slug))}
      data={[
        organization,
        coursePage(c),
        faqPage(c.faq),
        breadcrumbs([["Home", "/"], ["Courses", "/courses"], [c.title, `/course/${c.slug}`]]),
      ]}
    />
  );
}
