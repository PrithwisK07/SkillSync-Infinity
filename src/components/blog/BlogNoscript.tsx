import { CATS, POSTS } from "@/data/journal";

/** Plain-HTML version of the journal for visitors and crawlers without JavaScript.
 *  The engine replaces everything inside #view as soon as it runs, so this is never shown to normal visitors. */
export default function BlogNoscript() {
  return (
    <noscript>
      <h1>SkillSync Infinity Journal</h1>
      <p>Practical guides on careers, AI tools, performance marketing and entrepreneurship.</p>
      {CATS.map((cat) => (
        <section key={cat}>
          <h2>{cat}</h2>
          <ul>
            {POSTS.filter((p) => p.cat === cat).map((p) => (
              <li key={p.slug}>
                <a href={`/blog#${p.slug}`}>{p.title}</a> ({p.date}, {p.min} min read): {p.sum}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p>
        <a href="/">Back to the SkillSync Infinity home page</a>
      </p>
    </noscript>
  );
}
