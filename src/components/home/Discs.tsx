import type { CSSProperties } from "react";

export default function Discs() {
  return (
    <section className="dk" id="discs" data-tone="light" aria-label="Course library">
      <div className="dk-pin" id="dkPin">
        <div className="dk-body" id="dkBody">
          <p className="dk-lab dk-ll">About Courses</p>
          <p className="dk-lab dk-lr">Course Library</p>
          <h2 className="dk-head dk-hl">
            <span>Pick</span>
            <br />
            <span>a</span>
            <br />
            <span>disc</span>
          </h2>
          <p className="dk-head dk-hr" aria-hidden="true">
            <span>Load</span>
            <br />
            <span>a</span>
            <br />
            <span>skill</span>
          </p>
          <p className="dk-note">Pick a disc to load the course.</p>{" "}
          <a className="dk-all" role="button" tabIndex={0} data-courses="all">
            Browse all at once
          </a>{" "}
          <div className="dk-drive" id="dkDrive">
            <svg className="dk-case" viewBox="0 0 300 90" aria-hidden="true">
              <defs>
                <linearGradient id="dkMetal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#8d9094" />
                  <stop offset=".18" stopColor="#d6d8da" />
                  <stop offset=".6" stopColor="#aeb1b5" />
                  <stop offset="1" stopColor="#74777c" />
                </linearGradient>
              </defs>
              <rect x="4" y="4" width="292" height="76" rx="5" fill="url(#dkMetal)" stroke="#4d5055" />
              <path d="M30 16h240v34H30z" fill="none" stroke="#85888d" strokeWidth="1.2" />
              <g fill="#6c6f74" stroke="#e8e9ea" strokeWidth="1.4">
                <circle cx="17" cy="24" r="5" />
                <circle cx="283" cy="24" r="5" />
              </g>
              <g transform="translate(46 22) scale(.9)">
                <path
                  d="M16 12C12 6 3 5 3 12s9 6 13 0 13-7 13 0-9 6-13 0"
                  fill="none"
                  stroke="#3b3e44"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                />
              </g>
              <text x="82" y="38" className="dk-print" fontSize="11" fill="#3b3e44" letterSpacing="2">
                SKILLSYNC DRIVE
              </text>
              <rect x="0" y="76" width="300" height="12" rx="3" fill="#d9d4c6" />
              <circle className="dk-led" cx="262" cy="64" r="4.5" />
            </svg>
            <div className="dk-slot">
              <div className="dk-tray" id="dkTray">
                <svg className="dk-plate" viewBox="0 0 264 272" aria-hidden="true">
                  <rect x="8" y="-20" width="248" height="276" rx="4" fill="#26272a" stroke="#45464b" />
                  <path d="M8 0h14v246H8zM242 0h14v246h-14z" fill="#1b1c1e" />
                  <circle cx="132" cy="126" r="114" fill="#1e1f22" stroke="#4a4b50" strokeWidth="2" />
                  <circle cx="132" cy="126" r="70" fill="#242528" stroke="#3a3b40" />
                  <path d="M94-20h76v142a38 38 0 0 1-76 0Z" fill="#050505" />
                  <g fill="#050505">
                    <rect x="40" y="222" width="42" height="14" rx="7" />
                    <rect x="182" y="222" width="42" height="14" rx="7" />
                  </g>
                  <rect x="0" y="254" width="264" height="17" rx="4" fill="#d9d4c6" stroke="#a9a496" />
                </svg>
                <span className="dk-seat" id="dkSeat" />
              </div>
            </div>
          </div>
          <p className="dk-tip" id="dkTip" aria-live="polite">
            Insert a disc.
          </p>
          <div className="dk-ring">
            <button
              type="button"
              className="dk-cd"
              data-i="0"
              aria-haspopup="dialog"
              aria-label="AI Performance Marketing Residency: open course details"
            >
              <span className="dk-face" style={{ "--face": "#e8c93a" } as CSSProperties}>
                <svg viewBox="0 0 200 200" aria-hidden="true" fill="#2b1d10">
                  <text x="100" y="52" textAnchor="middle" className="dk-hand" stroke="#2b1d10" fontSize="32">
                    Performance
                  </text>
                  <text x="100" y="160" textAnchor="middle" className="dk-hand" stroke="#2b1d10" fontSize="37">
                    Marketing
                  </text>
                  <text x="36" y="103" textAnchor="middle" className="dk-print" fontSize="13">
                    CD-R
                  </text>
                  <g transform="translate(150 94) scale(.9)">
                    <path
                      d="M16 12C12 6 3 5 3 12s9 6 13 0 13-7 13 0-9 6-13 0"
                      fill="none"
                      stroke="#2b1d10"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </g>
                  <text x="100" y="178" textAnchor="middle" className="dk-print" fontSize="6.4">
                    AI RESIDENCY · 4 MONTHS
                  </text>
                </svg>
              </span>
            </button>
            <button
              type="button"
              className="dk-cd"
              data-i="1"
              aria-haspopup="dialog"
              aria-label="AI Digital Marketer: open course details"
            >
              <span className="dk-face" style={{ "--face": "#5b34e6" } as CSSProperties}>
                <svg viewBox="0 0 200 200" aria-hidden="true" fill="#ffffff">
                  <text x="100" y="52" textAnchor="middle" className="dk-hand" stroke="#ffffff" fontSize="35">
                    AI Digital
                  </text>
                  <text x="100" y="160" textAnchor="middle" className="dk-hand" stroke="#ffffff" fontSize="37">
                    Marketer
                  </text>
                  <text x="36" y="103" textAnchor="middle" className="dk-print" fontSize="13">
                    CD-R
                  </text>
                  <g transform="translate(150 94) scale(.9)">
                    <path
                      d="M16 12C12 6 3 5 3 12s9 6 13 0 13-7 13 0-9 6-13 0"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </g>
                  <text x="100" y="178" textAnchor="middle" className="dk-print" fontSize="6.4">
                    BEGINNER · 8 WEEKS
                  </text>
                </svg>
              </span>
            </button>
            <button
              type="button"
              className="dk-cd"
              data-i="2"
              aria-haspopup="dialog"
              aria-label="Entrepreneurship and AI Accelerator: open course details"
            >
              <span className="dk-face" style={{ "--face": "#cfd2d6" } as CSSProperties}>
                <svg viewBox="0 0 200 200" aria-hidden="true" fill="#1c1c22">
                  <text x="100" y="52" textAnchor="middle" className="dk-hand" stroke="#1c1c22" fontSize="37">
                    Founder
                  </text>
                  <text x="100" y="160" textAnchor="middle" className="dk-hand" stroke="#1c1c22" fontSize="32">
                    Accelerator
                  </text>
                  <text x="36" y="103" textAnchor="middle" className="dk-print" fontSize="13">
                    CD-R
                  </text>
                  <g transform="translate(150 94) scale(.9)">
                    <path
                      d="M16 12C12 6 3 5 3 12s9 6 13 0 13-7 13 0-9 6-13 0"
                      fill="none"
                      stroke="#1c1c22"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </g>
                  <text x="100" y="178" textAnchor="middle" className="dk-print" fontSize="6.4">
                    1-ON-1 · 15 WEEKS
                  </text>
                </svg>
              </span>
            </button>
            <button
              type="button"
              className="dk-cd"
              data-i="3"
              aria-haspopup="dialog"
              aria-label="Weekend Skill Sprints: open course details"
            >
              <span className="dk-face" style={{ "--face": "#f4f2ee" } as CSSProperties}>
                <svg viewBox="0 0 200 200" aria-hidden="true" fill="#241a3d">
                  <path d="M6 128Q100 214 194 128" fill="none" stroke="#e0356b" strokeWidth="7" />
                  <text x="100" y="52" textAnchor="middle" className="dk-hand" stroke="#241a3d" fontSize="27">
                    Skill Sprints
                  </text>
                  <text x="100" y="160" textAnchor="middle" className="dk-hand" stroke="#241a3d" fontSize="37">
                    36 skills
                  </text>
                  <text x="36" y="103" textAnchor="middle" className="dk-print" fontSize="13">
                    CD-R
                  </text>
                  <g transform="translate(150 94) scale(.9)">
                    <path
                      d="M16 12C12 6 3 5 3 12s9 6 13 0 13-7 13 0-9 6-13 0"
                      fill="none"
                      stroke="#241a3d"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </g>
                  <text x="100" y="178" textAnchor="middle" className="dk-print" fontSize="6.4">
                    WEEKENDS · CERTIFICATE
                  </text>
                </svg>
              </span>
            </button>
            <button
              type="button"
              className="dk-cd"
              data-i="4"
              aria-haspopup="dialog"
              aria-label="Data Science: open course details"
            >
              <span className="dk-face" style={{ "--face": "#efe7cf" } as CSSProperties}>
                <svg viewBox="0 0 200 200" aria-hidden="true" fill="#16324a">
                  <text x="100" y="52" textAnchor="middle" className="dk-hand" stroke="#16324a" fontSize="37">
                    Data
                  </text>
                  <text x="100" y="160" textAnchor="middle" className="dk-hand" stroke="#16324a" fontSize="37">
                    Science
                  </text>
                  <text x="36" y="103" textAnchor="middle" className="dk-print" fontSize="13">
                    CD-R
                  </text>
                  <g transform="translate(150 94) scale(.9)">
                    <path
                      d="M16 12C12 6 3 5 3 12s9 6 13 0 13-7 13 0-9 6-13 0"
                      fill="none"
                      stroke="#16324a"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </g>
                  <text x="100" y="178" textAnchor="middle" className="dk-print" fontSize="6.4">
                    LIVE ONLINE · 3 MONTHS
                  </text>
                </svg>
              </span>
            </button>
            <button
              type="button"
              className="dk-cd"
              data-i="5"
              aria-haspopup="dialog"
              aria-label="Embedded Systems: open course details"
            >
              <span className="dk-face" style={{ "--face": "#8fd83f" } as CSSProperties}>
                <svg viewBox="0 0 200 200" aria-hidden="true" fill="#12240a">
                  <text x="100" y="52" textAnchor="middle" className="dk-hand" stroke="#12240a" fontSize="37">
                    Embedded
                  </text>
                  <text x="100" y="160" textAnchor="middle" className="dk-hand" stroke="#12240a" fontSize="37">
                    Systems
                  </text>
                  <text x="36" y="103" textAnchor="middle" className="dk-print" fontSize="13">
                    CD-R
                  </text>
                  <g transform="translate(150 94) scale(.9)">
                    <path
                      d="M16 12C12 6 3 5 3 12s9 6 13 0 13-7 13 0-9 6-13 0"
                      fill="none"
                      stroke="#12240a"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </g>
                  <text x="100" y="178" textAnchor="middle" className="dk-print" fontSize="6.4">
                    ARDUINO · ATMEGA328
                  </text>
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
