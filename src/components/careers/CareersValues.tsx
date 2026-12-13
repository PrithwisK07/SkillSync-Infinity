import { VALUES } from "@/data/careers";

export default function CareersValues() {
  return (
    <section className="values" aria-labelledby="valuesTitle">
      <h2 id="valuesTitle" className="rv">
        How we <span>work</span>
      </h2>
      <ul>
        {VALUES.map((v, i) => (
          <li key={v.title} className="vcard rv" style={{ "--d": `${i * 0.08}s` } as React.CSSProperties}>
            <span className="vnum" aria-hidden="true">
              0{i + 1}
            </span>
            <h3>{v.title}</h3>
            <p>{v.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
