import { FAQ } from "@/data/contact";

/* The dark questions band. Pass another list of [question, answer] pairs to reuse it on a different page. */
export default function ContactFaq({ items = FAQ }: { items?: [string, string][] }) {
  return (
    <section className="faq pin dark" aria-labelledby="faqTitle">
      <div className="faq-in">
        <h2 id="faqTitle" className="rv">
          Common <span>questions</span>
        </h2>
        <div className="faq-list">
          {items.map(([q, a], i) => (
            <details key={q} className="rv" style={{ "--d": `${i * 0.06}s` } as React.CSSProperties}>
              <summary>
                <span>{q}</span>
                <i aria-hidden="true" />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
