export default function Commitments() {
  return (
    <>
      <div className="statement-only">
        <h2
          className="stmt-h rv"
          style={{
            font: "500 clamp(34px,4.7vw,92px)/1.04 var(--sans)",
            letterSpacing: "-.03em",
            maxWidth: "16em",
            textWrap: "balance",
          }}
        >
          Our commitments to learners:
        </h2>
      </div>
      <hr className="rule" />
      <div className="prog" id="prog" aria-hidden="true">
        <i />
      </div>
      <div className="drag" id="drag" tabIndex={0} aria-label="Our commitments to learners, scroll sideways">
        <article className="col">
          <span className="no">01</span>
          <h3>Practitioners, not career academics</h3>
          <p>Our mentors run campaigns, build products and grow businesses.</p>
        </article>
        <article className="col">
          <span className="no">02</span>
          <h3>Curriculum updated every quarter</h3>
          <p>New tools and platform changes are added as the industry moves.</p>
        </article>
        <article className="col">
          <span className="no">03</span>
          <h3>Lifetime access</h3>
          <p>Recordings, materials and future updates at no extra cost.</p>
        </article>
        <article className="col">
          <span className="no">04</span>
          <h3>No inflated promises</h3>
          <p>
            We offer placement support, not job guarantees, and we’ll always tell you which programme fits, even if it’s
            none of ours.
          </p>
        </article>
      </div>
    </>
  );
}
