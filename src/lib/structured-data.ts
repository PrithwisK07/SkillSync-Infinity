import { COURSES, upcomingBatch, type Course } from "@/data/courses";
import { UPDATED } from "@/data/article-seo";
import { POSTS, PHOTOS, type Post } from "@/data/journal";
import { COMPANY, CORPORATE_OFFICE, CONTACT, SITE_NAME, SITE_URL, SOCIAL, absoluteUrl, isoDate } from "@/lib/site";

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

export const organizationRef = { "@id": ORG_ID };

export const organization = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "Organization"],
  "@id": ORG_ID,
  name: SITE_NAME,
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: absoluteUrl("/icon-512.png"), width: 512, height: 512 },
  image: absoluteUrl("/og/home.jpg"),
  description:
    "SkillSync Infinity is an AI-first career education company from Bengaluru and a digital marketing agency, teaching practical, AI-ready skills through live, project-based programmes.",
  legalName: COMPANY.legalName,
  identifier: { "@type": "PropertyValue", propertyID: "CIN", value: COMPANY.cin },
  address: {
    "@type": "PostalAddress",
    streetAddress: CORPORATE_OFFICE.street,
    addressLocality: CORPORATE_OFFICE.city,
    addressRegion: CORPORATE_OFFICE.region,
    postalCode: CORPORATE_OFFICE.postalCode,
    addressCountry: "IN",
  },
  location: [
    {
      "@type": "Place",
      name: "Corporate office",
      address: {
        "@type": "PostalAddress",
        streetAddress: CORPORATE_OFFICE.street,
        addressLocality: CORPORATE_OFFICE.city,
        addressRegion: CORPORATE_OFFICE.region,
        postalCode: CORPORATE_OFFICE.postalCode,
        addressCountry: "IN",
      },
    },
    {
      "@type": "Place",
      name: "Registered office",
      address: {
        "@type": "PostalAddress",
        streetAddress: COMPANY.street,
        addressLocality: COMPANY.city,
        addressRegion: COMPANY.region,
        postalCode: COMPANY.postalCode,
        addressCountry: "IN",
      },
    },
  ],
  email: CONTACT.email,
  telephone: CONTACT.telephone,
  sameAs: SOCIAL,
  areaServed: "IN",
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "admissions",
      email: CONTACT.email,
      telephone: CONTACT.telephone,
      availableLanguage: ["English", "Hindi"],
    },
  ],
};

export const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": SITE_ID,
  url: SITE_URL,
  name: SITE_NAME,
  inLanguage: "en-IN",
  publisher: organizationRef,
};

export function breadcrumbs(items: [name: string, path: string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absoluteUrl(path),
    })),
  };
}

export const aboutPage = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: absoluteUrl("/about"),
  name: `About ${SITE_NAME}`,
  isPartOf: { "@id": SITE_ID },
  about: organizationRef,
  inLanguage: "en-IN",
};

export const contactPage = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: absoluteUrl("/contact"),
  name: `Contact ${SITE_NAME}`,
  isPartOf: { "@id": SITE_ID },
  about: organizationRef,
  inLanguage: "en-IN",
};

/* A plain page, not JobPosting markup: Google requires a real, current opening for that. */
export const careersPage = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: absoluteUrl("/careers"),
  name: `Careers at ${SITE_NAME}`,
  isPartOf: { "@id": SITE_ID },
  about: organizationRef,
  inLanguage: "en-IN",
};

const courseId = (c: Course) => `${absoluteUrl(`/course/${c.slug}`)}#course`;

export const courseList = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  url: absoluteUrl("/courses"),
  name: `${SITE_NAME} courses`,
  isPartOf: { "@id": SITE_ID },
  inLanguage: "en-IN",
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: COURSES.length,
    itemListElement: COURSES.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: absoluteUrl(`/course/${c.slug}`),
      item: {
        "@type": "Course",
        name: c.title,
        description: c.tag,
        "@id": courseId(c),
        url: absoluteUrl(`/course/${c.slug}`),
        provider: { "@type": "Organization", name: SITE_NAME, sameAs: SITE_URL, "@id": ORG_ID },
        hasCourseInstance: upcomingBatch(c)
          ? { "@type": "CourseInstance", courseMode: "Online", startDate: upcomingBatch(c)!.start }
          : undefined,
      },
    })),
  },
};

export const journal = {
  "@context": "https://schema.org",
  "@type": "Blog",
  url: absoluteUrl("/blog"),
  name: `${SITE_NAME} Journal`,
  description: "Guides on careers, AI tools, performance marketing and entrepreneurship from SkillSync Infinity.",
  inLanguage: "en-IN",
  publisher: organizationRef,
  blogPost: POSTS.map(blogPosting),
};

/** "24 Dec 2026" → "2026-12-24T00:00:00+05:30". Google asks for a time zone; only the day is known, so it is midnight in India. */
function istDateTime(label?: string) {
  return label && isoDate(label) ? `${isoDate(label)}T00:00:00+05:30` : undefined;
}

/** One article, as listed on /blog and on its own page. */
export function blogPosting(p: Post) {
  const photo = PHOTOS[p.slug];
  const url = absoluteUrl(`/blog/${p.slug}`);
    return {
      "@type": "BlogPosting",
      headline: p.title,
      description: p.sum,
      "@id": `${url}#article`,
      url,
      mainEntityOfPage: url,
      datePublished: istDateTime(p.date),
      dateModified: istDateTime(UPDATED[p.slug]),
      articleSection: p.cat,
      image: photo ? absoluteUrl(`/blog-images/${photo[0]}`) : undefined,
      inLanguage: "en-IN",
      author: organizationRef,
      publisher: organizationRef,
    };
}

/** Questions and answers that are visible on the page. */
export function faqPage(faq: [question: string, answer: string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}

/** A course's fee: exact, a starting price ("From ₹2,999"), or nothing while the page says "On enquiry". */
function courseOffer(c: Course) {
  if (!c.feeNum) return undefined;
  const base = { "@type": "Offer", category: "Paid", priceCurrency: "INR", url: absoluteUrl(`/course/${c.slug}`) };
  return /^From /.test(c.fee)
    ? { ...base, priceSpecification: { "@type": "PriceSpecification", minPrice: c.feeNum, priceCurrency: "INR" } }
    : { ...base, price: c.feeNum };
}

/** One course, saying only what its page shows. */
export function coursePage(c: Course) {
  const span = /^(\d+) (week|month)s$/.exec(c.hours); // "8 weeks"; the sprints give live hours instead
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": courseId(c),
    name: c.title,
    description: c.lead?.intro ?? c.page?.intro ?? c.tag,
    url: absoluteUrl(`/course/${c.slug}`),
    image: absoluteUrl("/og/courses.jpg"),
    inLanguage: "en-IN",
    provider: { "@type": "Organization", name: SITE_NAME, sameAs: SITE_URL, "@id": ORG_ID },
    teaches: c.out,
    educationalLevel: c.level,
    coursePrerequisites: c.prereq,
    educationalCredentialAwarded: c.cert,
    syllabusSections: (c.mods as [string, string[], string?, string?][]).map(([name, topics, , line]) => ({
      "@type": "Syllabus",
      name,
      description: line ?? (topics.length ? topics.join(", ") : undefined),
    })),
    offers: courseOffer(c),
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Online",
      startDate: upcomingBatch(c)?.start,
      ...(span
        ? { courseSchedule: { "@type": "Schedule", repeatFrequency: span[2] === "week" ? "Weekly" : "Monthly", repeatCount: +span[1] } }
        : { courseWorkload: c.hours }),
    },
  };
}

/** /skill-sprints: the weekend courses as a list of links to their own pages. */
export function sprintList(sprints: Course[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: absoluteUrl("/skill-sprints"),
    name: `Weekend Skill Sprints by ${SITE_NAME}`,
    isPartOf: { "@id": SITE_ID },
    inLanguage: "en-IN",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: sprints.length,
      itemListElement: sprints.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.title,
        url: absoluteUrl(`/course/${c.slug}`),
      })),
    },
  };
}

export const papPage = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: absoluteUrl("/pay-after-placement"),
  name: `Pay after placement at ${SITE_NAME}`,
  isPartOf: { "@id": SITE_ID },
  about: { "@id": `${absoluteUrl("/course/digital-marketing-ai")}#course` },
  inLanguage: "en-IN",
};
