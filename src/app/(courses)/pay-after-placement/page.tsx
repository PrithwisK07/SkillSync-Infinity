import CourseShell from "@/components/courses/CourseShell";
import { PAP_FAQ, papHtml } from "@/lib/courses/pages";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbs, faqPage, organization, papPage } from "@/lib/structured-data";

export const revalidate = 3600; // the fee card shows the next batch date until it has passed

export const metadata = buildMetadata({
  title: "Pay After Placement Course in Digital Marketing",
  description:
    "A 16-week live online digital marketing course where part of the fee is paid after you are placed. See what counts as placement and the conditions.",
  path: "/pay-after-placement",
  image: "courses.jpg",
  imageAlt: "SkillSync Infinity courses: learn it live, build it for real",
  keywords: [],
});

export default function PayAfterPlacementPage() {
  return (
    <CourseShell
      dock
      html={papHtml()}
      data={[
        organization,
        papPage,
        faqPage(PAP_FAQ),
        breadcrumbs([["Home", "/"], ["Courses", "/courses"], ["Pay after placement", "/pay-after-placement"]]),
      ]}
    />
  );
}
