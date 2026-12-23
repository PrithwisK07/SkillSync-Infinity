import { COURSES } from "@/data/courses";
import { POSTS } from "@/data/journal";
import { COMPANY, CONTACT, CORPORATE_OFFICE, SITE_NAME, absoluteUrl } from "@/lib/site";

/* /llms.txt: a plain-text guide to the site for AI assistants, built from the same data as the pages. */
export const dynamic = "force-static";

const office = (o: typeof COMPANY | typeof CORPORATE_OFFICE) => `${o.street}, ${o.city}, ${o.region} ${o.postalCode}`;
const link = (name: string, path: string, note?: string) => `- [${name}](${absoluteUrl(path)})${note ? `: ${note}` : ""}`;
const courses = (kind: string) =>
  COURSES.filter((c) => c.kind === kind).map((c) => link(c.title, `/course/${c.slug}`, `${c.tag} ${c.hours}, live online. Fee: ${c.fee}.`));

const TEXT = `# ${SITE_NAME}

> ${COMPANY.legalName} is an edtech platform and digital marketing agency in Bengaluru, India. It runs live, project-based programmes in AI performance marketing, data science, cloud and entrepreneurship.

- Legal name: ${COMPANY.legalName}
- CIN: ${COMPANY.cin}
- Corporate office: ${office(CORPORATE_OFFICE)}
- Registered office: ${office(COMPANY)}
- Email: ${CONTACT.email}
- Phone: ${CONTACT.phone}

## Pages

${[
  link("Home", "/", "programmes and agency services"),
  link("Courses", "/courses", "live programmes and weekend sprints"),
  link("Weekend Skill Sprints", "/skill-sprints", "short live online courses, one skill each"),
  link("Pay after placement", "/pay-after-placement", "how it works on the AI Performance Marketing Residency, and its conditions"),
  link("About", "/about", "the team, how teaching works and commitments to learners"),
  link("Blog", "/blog", "guides on careers, AI tools and performance marketing"),
  link("Careers", "/careers", "open roles and internships"),
  link("Contact", "/contact", "counselling, marketing services and partnerships"),
  link("Terms of Use", "/terms"),
  link("Privacy Policy", "/privacy"),
].join("\n")}

## Flagship programmes

${courses("program").join("\n")}

## 3-month courses

${courses("long").join("\n")}

## Weekend Skill Sprints

${courses("sprint").join("\n")}

## Articles

${POSTS.map((p) => link(p.title, `/blog/${p.slug}`, p.sum)).join("\n")}
`;

export const GET = () => new Response(TEXT, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
