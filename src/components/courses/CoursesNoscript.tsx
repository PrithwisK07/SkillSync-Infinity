import { COURSES } from "@/data/courses";

/** Plain-HTML version of the course catalogue for visitors and crawlers without JavaScript.
 *  The engine replaces everything inside #view as soon as it runs, so this is never shown to normal visitors. */
export default function CoursesNoscript() {
  const cats = [...new Set(COURSES.map((c) => c.cat))];
  return (
    <noscript>
      <h1>SkillSync Infinity courses</h1>
      <p>Live, project-based programmes and weekend sprints. Learn it live, build it for real.</p>
      {cats.map((cat) => (
        <section key={cat}>
          <h2>{cat}</h2>
          <ul>
            {COURSES.filter((c) => c.cat === cat).map((c) => (
              <li key={c.slug}>
                <a href={`/course/${c.slug}`}>{c.title}</a>: {c.tag}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p>
        <a href="/skill-sprints">Weekend Skill Sprints</a>, <a href="/pay-after-placement">Pay after placement</a>
      </p>
      <p>
        <a href="/">Back to the SkillSync Infinity home page</a>
      </p>
    </noscript>
  );
}
