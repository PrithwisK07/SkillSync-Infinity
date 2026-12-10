import type { CSSProperties } from "react";

export default function Gallery() {
  return (
    <div className="gal">
      <figure>
        <img
          src="/about-images/live-class.webp"
          alt="An instructor teaching a live class"
          width="560"
          height="373"
          loading="lazy"
          decoding="async"
        />
      </figure>
      <figure style={{ "--d": ".12s" } as CSSProperties}>
        <img
          src="/about-images/learners.webp"
          alt="Learners discussing ideas together"
          width="620"
          height="413"
          loading="lazy"
          decoding="async"
        />
      </figure>
      <figure style={{ "--d": ".24s" } as CSSProperties}>
        <img
          src="/about-images/workshop.webp"
          alt="A team workshop around a whiteboard"
          width="620"
          height="465"
          loading="lazy"
          decoding="async"
        />
      </figure>
    </div>
  );
}
