import CoursesHeader from "@/components/courses/CoursesHeader";
import CoursesEngine from "@/components/courses/CoursesEngine";
import CoursesNoscript from "@/components/courses/CoursesNoscript";
import JsonLd from "@/components/shared/JsonLd";
import { breadcrumbs, courseList, organization } from "@/lib/structured-data";
import SiteFooter from "@/components/shared/SiteFooter";

export default function CoursesPage() {
  return (
    <>
      <JsonLd data={[organization, courseList, breadcrumbs([["Home", "/"], ["Courses", "/courses"]])]} />
      <CoursesHeader />
      {/* the engine draws the library / course detail views into #view */}
      <main id="view">
        <CoursesNoscript />
      </main>
      <SiteFooter page="courses" />
      <CoursesEngine />
    </>
  );
}
