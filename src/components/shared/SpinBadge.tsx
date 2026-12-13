/* A round badge with text that turns slowly around an arrow. It is a link, so the text ring is hidden from
   screen readers and the link gets its own label. The ring stops with reduced motion (contact.css). */
export default function SpinBadge({
  id,
  text,
  href,
  label,
  className = "",
}: {
  id: string;
  text: string;
  href: string;
  label: string;
  className?: string;
}) {
  return (
    <a className={`spin ${className}`.trim()} href={href}>
      <span className="sr">{label}</span>
      <svg className="spin-ring" viewBox="0 0 104 104" aria-hidden="true" focusable="false">
        <defs>
          <path id={id} d="M52 52 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
        </defs>
        <text>
          <textPath href={`#${id}`} textLength="236" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="spin-core">
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2 10 10 2M4 2h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </a>
  );
}
