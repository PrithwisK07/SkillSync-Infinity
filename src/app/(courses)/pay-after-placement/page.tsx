import CourseShell from "@/components/courses/CourseShell";
import { PAP_FAQ, papHtml } from "@/lib/courses/pages";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbs, faqPage, organization, papPage } from "@/lib/structured-data";

export const revalidate = 3600; // the fee card shows the next batch date until it has passed

export const metadata = buildMetadata({
  title: "Pay After Placement: Conditions and How It Works",
  description:
    "How pay after placement works on the AI Performance Marketing Residency: what counts as placement, the programme conditions, and what to ask before you enrol.",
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
