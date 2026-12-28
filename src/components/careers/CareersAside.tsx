import { CONTACT } from "@/lib/site";
import { DIRECT } from "@/lib/whatsapp";
import { prettySize, RESUME_MAX_BYTES } from "@/lib/careers/schema";

export default function CareersAside() {
  return (
    <aside className="aside" aria-label="About applying">
      <div className="card lime rv">
        <small>Resume</small>
        <b>Up to {prettySize(RESUME_MAX_BYTES)}</b>
        <p>PDF, DOC or DOCX. A PDF keeps your layout exactly as you made it.</p>
      </div>
      <div className="card rv" style={{ "--d": ".06s" } as React.CSSProperties}>
        <small>Prefer email?</small>
        <ul className="lines">
          <li>
            <a href={`mailto:${CONTACT.careersEmail}?subject=${encodeURIComponent("Application")}`}>{CONTACT.careersEmail}</a>
          </li>
          <li>
            <a {...DIRECT} href="https://wa.me/919867394303" target="_blank" rel="noopener">
              WhatsApp {CONTACT.phone}
            </a>
          </li>
        </ul>
      </div>
      <div className="card ink rv" style={{ "--d": ".1s" } as React.CSSProperties}>
        <small>Not sure where you fit?</small>
        <p className="aside-p">Choose “Something else” and describe the work you would like to do. We read every application.</p>
      </div>
    </aside>
  );
}
