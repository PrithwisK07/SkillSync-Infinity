import CoursesHeader from "./CoursesHeader";
import CoursePageEngine from "./CoursePageEngine";
import JsonLd from "@/components/shared/JsonLd";
import SiteFooter from "@/components/shared/SiteFooter";
import { COURSE_LINKS } from "@/data/courses";

/** Frame of the pages under "Courses" that are complete in the server's HTML. `dock`: has the fixed buttons on phones. */
export default function CourseShell({ html, data, dock }: { html: string; data: object[]; dock?: boolean }) {
  return (
    <>
      <JsonLd data={data} />
      <CoursesHeader base="/courses" />
      <main id="view" className={dock ? "has-dock" : undefined} dangerouslySetInnerHTML={{ __html: html }} />
      <SiteFooter page="course" />
      <CoursePageEngine whatsapp={COURSE_LINKS.whatsapp} />
    </>
  );
}
