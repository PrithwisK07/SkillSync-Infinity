import CoursesHeader from "@/components/courses/CoursesHeader";
import CoursesEngine from "@/components/courses/CoursesEngine";
import SiteFooter from "@/components/shared/SiteFooter";

export default function CoursesPage() {
  return (
    <>
      <CoursesHeader />
      {/* the engine draws the library / course detail views into #view */}
      <main id="view" />
      <SiteFooter page="courses" />
      <CoursesEngine />
    </>
  );
}
