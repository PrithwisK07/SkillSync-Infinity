import "@/styles/brand.css";

/* The SkillSync Infinity logo. Two copies are drawn and CSS shows one, so the
   logo stays readable whichever colour the bar around it is in at that moment:
   the dark-text copy on light sections, the light-text copy on dark ones. */
export default function BrandLogo({ label }: { label?: string }) {
  return (
    <span className="brand-logo" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : "true"}>
      <img className="bl-lt" src="/brand/logo-horizontal.webp" alt="" width={544} height={144} decoding="async" />
      <img className="bl-dk" src="/brand/logo-horizontal-dark.webp" alt="" width={544} height={144} decoding="async" />
    </span>
  );
}
