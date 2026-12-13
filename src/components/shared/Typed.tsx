/* A line of the big headline with every letter in its own span, so the page script can type it out
   (see ContactEngine). The letters are real text in the HTML: hidden until typed, readable by search
   engines, and shown at once without JavaScript (the noscript rule in the hero) or with reduced motion. */
export default function Typed({ text }: { text: string }) {
  return (
    <span className="t">
      {text.split(" ").map((word, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span className="w">
            {[...word.toUpperCase()].map((ch, j) => (
              <span key={j} className="c">
                {ch}
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}
