import CourseShell from "@/components/courses/CourseShell";
import { SPRINTS, SPRINT_FAQ, sprintsHtml } from "@/lib/courses/pages";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbs, faqPage, organization, sprintList } from "@/lib/structured-data";

export const revalidate = 3600; // shows the next batch date until it has passed

export const metadata = buildMetadata({
  title: "Weekend Skill Sprints: Live Online Short Courses",
  description: `${SPRINTS.length} live online weekend courses in AI, data, programming, engineering, business, design, cyber security and healthcare. ${SPRINTS[0].hours} each, ${SPRINTS[0].fee} per course.`,
  path: "/skill-sprints",
  image: "courses.jpg",
  imageAlt: "SkillSync Infinity courses: learn it live, build it for real",
  keywords: [],
});

export default function SkillSprintsPage() {
  return (
    <CourseShell
      html={sprintsHtml()}
      data={[
        organization,
        sprintList(SPRINTS),
        faqPage(SPRINT_FAQ),
        breadcrumbs([["Home", "/"], ["Courses", "/courses"], ["Weekend Skill Sprints", "/skill-sprints"]]),
      ]}
    />
  );
}
