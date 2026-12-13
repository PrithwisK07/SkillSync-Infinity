import { FAQ } from "@/data/contact";

export default function ContactFaq() {
  return (
    <section className="faq pin dark" aria-labelledby="faqTitle">
      <div className="faq-in">
        <h2 id="faqTitle" className="rv">
          Common <span>questions</span>
        </h2>
        <div className="faq-list">
          {FAQ.map(([q, a], i) => (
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
