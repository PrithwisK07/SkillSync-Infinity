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

const titleOf = (c: Course) => `${c.title} ${c.kind === "sprint" ? "Weekend Course" : `Course: ${c.hours}, Live Online`}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = bySlug((await params).slug);
  const fee = c.feeNum ? `Fee: ${c.fee.replace(/^From/, "from")}.` : "Fee on enquiry.";
  const own = c.lead ?? c.page;
  // Some taglines already say how the course is taught; don't say it twice.
  const how = c.fmt.startsWith("Live online on weekends") ? "Live online on weekends" : "Live online";
  const when = /live online/i.test(c.tag) ? c.hours : `${how}, ${c.hours}`;
  return buildMetadata({
    title: own?.title ?? titleOf(c),
    absoluteTitle: !!own, // long enough without the company name
    description: own?.description ?? `${c.tag} ${when}. ${fee}`,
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
