import Typed from "@/components/shared/Typed";
import LegalToc from "@/components/legal/LegalToc";
import type { LegalDoc } from "@/data/legal";
import { CONTACT } from "@/lib/site";

/* One legal page: a typed headline like the other pages, a contents list that follows the reader, and the sections. */
export default function LegalDocument({ doc }: { doc: LegalDoc }) {
  const other = doc.slug === "privacy" ? { href: "/terms", label: "Terms of Use" } : { href: "/privacy", label: "Privacy Policy" };
  return (
    <>
      <section className="hero h-legal" aria-labelledby="legalTitle">
        <noscript>
          <style>{".c{opacity:1!important}.dot{scale:1!important}"}</style>
        </noscript>
        <div className="hero-top">
          <p className="eyebrow rv">{doc.eyebrow}</p>
          <h1 id="legalTitle" aria-label={`${doc.line[0]} ${doc.line[1]}`}>
            <span className="ln" aria-hidden="true">
              <Typed text={doc.line[0]} />
            </span>{" "}
            <span className="ln" aria-hidden="true">
              <Typed text={doc.line[1]} />
              <i className="dot" />
            </span>
          </h1>
        </div>
        <div className="rule" />
        <div className="lg-meta">
          <p className="lg-intro rv">{doc.intro}</p>
          <dl className="lg-facts rv" style={{ "--d": ".08s" } as React.CSSProperties}>
            <div>
              <dt>Last updated</dt>
              <dd>{doc.updated}</dd>
            </div>
            <div>
              <dt>Questions</dt>
              <dd>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </dd>
            </div>
            <div>
              <dt>Also read</dt>
              <dd>
                <a href={other.href}>{other.label}</a>
              </dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="lg" aria-label={doc.title}>
        <LegalToc items={doc.sections.map(({ id, title }) => ({ id, title }))} />
        <div className="lg-body">
          {doc.sections.map((s, i) => (
            <article key={s.id} id={s.id} className="lg-sec rv">
              <h2>
                <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              {s.body.map((b, j) =>
                typeof b === "string" ? (
                  <p key={j}>{b}</p>
                ) : (
                  <ul key={j}>
                    {b.list.map(li => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                ),
              )}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
