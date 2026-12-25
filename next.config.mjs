const YEAR = "public, max-age=31536000, immutable";
const MONTH = "public, max-age=2592000, stale-while-revalidate=604800";
const DAY = "public, max-age=86400, stale-while-revalidate=604800";
// Pages: Next defaults to s-maxage=1y, which lets a CDN keep an old deploy for a year. Browsers always re-check; a CDN may keep a copy for 10 minutes at most.
const HTML = "public, max-age=0, s-maxage=600, must-revalidate";

/** @type {import("next").NextConfig} */
const nextConfig = {
  // The scroll/animation engines (GSAP timelines, WebGL, canvas) are ported 1:1 from the
  // original site and attach to the DOM imperatively once. Strict Mode's dev-only double
  // mount would run them twice, so it is switched off to keep behaviour identical.
  reactStrictMode: false,
  images: { unoptimized: true },
  poweredByHeader: false,
  // Put the (small) page CSS into the HTML so first paint does not wait for a stylesheet request.
  experimental: { inlineCss: true },
  // Addresses from the previous static site that search engines and old links still use.
  async redirects() {
    const to = (destination) => (source) => ({ source, destination, permanent: true });
    // Each goes to its closest page in one hop. Never list an address that has a page of its own.
    return [
      // Weekend sprints kept their names when they moved to /course.
      to("/skill-sprints")("/sprint"),
      to("/course/:slug")("/sprint/:slug"),
      to("/skill-sprints#:topic")("/skill-sprints-:topic"), // the sections kept their names too
      // Courses that were renamed or are no longer offered.
      to("/course/data-science")("/course/data-science-3-months"),
      to("/course/data-science")("/course/data-science-analytics"),
      to("/course/embedded-systems")("/course/embedded-systems-3-months"),
      to("/course/cloud-computing")("/course/cloud-cybersecurity"),
      to("/pay-after-placement")("/pay-after-placement-vs-emi"),
      // The two local landing pages. On the live server an older .htaccess rule answers these first.
      to("/blog/digital-marketing-courses-in-bangalore")("/digital-marketing-course-bangalore"),
      to("/blog/digital-marketing-courses-in-bangalore")("/digital-marketing-course-rajajinagar"),
      to("/llms.txt")("/llms-full.txt"),
      // No page today covers these two; they show the nearest general page.
      to("/courses")("/webinars"),
      to("/about")("/certificates"),
      // Articles of the old blog that were not carried over, with the article nearest to each ("" is the library).
      ...Object.entries({
        "aeo-geo-specialist-career": "/seo-vs-aeo-vs-geo",
        "ai-marketing-team-for-solo-founders": "/start-a-business-with-ai-india",
        "chatgpt-vs-gemini-vs-perplexity-for-marketers": "/ai-tools-for-digital-marketing",
        "job-ready-skills-for-marketing-freshers": "/digital-marketing-career-roadmap-india",
        "dpdp-act-for-marketers": "",
        "first-party-data-playbook": "",
        "quick-commerce-marketing-for-small-brands": "",
      }).flatMap(([slug, article]) => [`/blog/${slug}`, `/blog-${slug}`].map(to(`/blog${article}`))),
      to("/blog/digital-marketing-courses-in-bangalore")("/blog/digital-marketing-courses-in-bengaluru"),
      // Oldest article addresses.
      to("/blog/:slug")("/blog-:slug"),
    ];
  },
  async headers() {
    return [
      { source: "/:page(|about|blog|courses|contact|skill-sprints|pay-after-placement|llms.txt)", headers: [{ key: "Cache-Control", value: HTML }] },
      { source: "/:section(course|blog)/:slug", headers: [{ key: "Cache-Control", value: HTML }] },
      // Next fingerprints everything under /_next/static itself. These are our own files from /public:
      { source: "/fonts/:file*", headers: [{ key: "Cache-Control", value: YEAR }] },
      {
        source: "/:dir(images|about-images|blog-images|og)/:file*",
        headers: [{ key: "Cache-Control", value: MONTH }],
      },
      {
        source: "/:file(favicon.ico|icon.svg|icon-192.png|icon-512.png|apple-touch-icon.png)",
        headers: [{ key: "Cache-Control", value: DAY }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // The home page embeds /blog, /courses and /about in iframes, so only same-origin framing is allowed.
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
