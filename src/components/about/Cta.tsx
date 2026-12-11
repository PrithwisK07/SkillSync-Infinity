export default function Cta() {
  return (
    <section className="cta" id="cta" aria-label="Get started">
      <div className="cta-in">
        <h2 aria-label="Ready to build skills that last?">
          <span>Ready to build</span>
          <span>skills that last?</span>
          <span className="eyes" aria-hidden="true">
            <i className="eye">
              <b />
            </i>
            <i className="eye">
              <b />
            </i>
          </span>
        </h2>
        <div className="cta-b">
          <a className="btn solid" href="/courses" data-go="courses">
            Explore programmes
          </a>{" "}
          <span>or</span>{" "}
          <a className="btn" href="mailto:enquiry@skillsyncinfinity.com">
            enquiry@skillsyncinfinity.com
          </a>
        </div>
      </div>
    </section>
  );
}
