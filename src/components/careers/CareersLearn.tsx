const LINKS = [
  ["AI Performance Marketing Residency", "/course/digital-marketing-ai"],
  ["AI Digital Marketer", "/course/ai-digital-marketer"],
  ["Entrepreneurship & AI Accelerator", "/course/entrepreneurship-ai"],
  ["Weekend Skill Sprints", "/skill-sprints"],
  ["Contact us", "/contact"],
];

/* Below the application form: many visitors reach this page from a search or an AI assistant while looking for a course. */
export default function CareersLearn() {
  return (
    <aside className="card learn rv" aria-labelledby="learnTitle">
      <div>
        <h2 id="learnTitle">Looking for a course instead?</h2>
        <p>This page is for job applicants. If you want to learn with us, start here.</p>
      </div>
      <ul>
        {LINKS.map(([label, href]) => (
          <li key={href}>
            <a className="pill" href={href}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
