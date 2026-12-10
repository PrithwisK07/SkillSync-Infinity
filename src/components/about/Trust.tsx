import type { CSSProperties } from "react";

export default function Trust() {
  return (
    <div className="trust">
      <div className="tc brand rv">
        <div className="brandmark">
          <svg viewBox="0 0 32 24" aria-hidden="true">
            <path
              d="M16 12C12 6 3 5 3 12s9 6 13 0 13-7 13 0-9 6-13 0"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </svg>
          SkillSync
        </div>
        <span className="tag">©2026 · Bengaluru</span>
      </div>
      <div className="tc rv" style={{ "--d": ".1s" } as CSSProperties}>
        <span className="big">36</span>
        <span className="tag">Weekend skill sprints</span>
      </div>
      <div className="tc rv" style={{ "--d": ".2s" } as CSSProperties}>
        <span className="big">100%</span>
        <span className="tag">Live online, across India</span>
      </div>
    </div>
  );
}
