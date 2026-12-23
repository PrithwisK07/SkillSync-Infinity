import { COURSES, upcomingBatch } from "@/data/courses";
import { POSTS, PHOTOS } from "@/data/journal";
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
      url: absoluteUrl(`/courses#${c.slug}`),
      item: {
        "@type": "Course",
        name: c.title,
        description: c.tag,
        url: absoluteUrl(`/courses#${c.slug}`),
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
  blogPost: POSTS.map((p) => {
    const photo = PHOTOS[p.slug];
    return {
      "@type": "BlogPosting",
      headline: p.title,
      description: p.sum,
      url: absoluteUrl(`/blog#${p.slug}`),
      mainEntityOfPage: absoluteUrl(`/blog#${p.slug}`),
      datePublished: isoDate(p.date) || undefined,
      articleSection: p.cat,
      image: photo ? absoluteUrl(`/blog-images/${photo[0]}`) : undefined,
      inLanguage: "en-IN",
      author: organizationRef,
      publisher: organizationRef,
    };
  }),
};
