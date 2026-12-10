export default function Marquee() {
  return (
    <section className="marq" data-dark="" aria-label="Future skills, synced till infinity">
      <div className="band">
        <div className="belt" id="belt" aria-hidden="true">
          <span>
            Future skills, synced till infinity
            <svg viewBox="0 0 32 24">
              <path
                d="M16 12C12 6 3 5 3 12s9 6 13 0 13-7 13 0-9 6-13 0"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>
          </span>{" "}
          <span>
            Future skills, synced till infinity
            <svg viewBox="0 0 32 24">
              <path
                d="M16 12C12 6 3 5 3 12s9 6 13 0 13-7 13 0-9 6-13 0"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </div>
      </div>
    </section>
  );
}
