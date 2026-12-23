import type { Metadata, Viewport } from "next";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

interface PageSeo {
  title: string;
  description: string;
  /** Route path, e.g. "/about". Used for the canonical URL and og:url. */
  path: string;
  /** File name inside /public/og (1200x630). */
  image: string;
  imageAlt: string;
  /** Use the title exactly as given (home page) instead of "<title> | SkillSync Infinity". */
  absoluteTitle?: boolean;
  keywords?: string[];
  /** Articles: Open Graph type "article" with its dates ("2026-12-04"). */
  article?: { published: string; modified?: string; section: string };
}

export function buildMetadata({ title, description, path, image, imageAlt, absoluteTitle, keywords, article }: PageSeo): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const img = { url: absoluteUrl(`/og/${image}`), width: 1200, height: 630, alt: imageAlt };
  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: fullTitle },
    description,
    keywords,
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    openGraph: {
      ...(article
        ? { type: "article" as const, publishedTime: article.published, modifiedTime: article.modified, section: article.section }
        : { type: "website" as const }),
      locale: "en_IN",
      siteName: SITE_NAME,
      url,
      title: fullTitle,
      description,
      images: [img],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [img.url] },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    },
    manifest: "/manifest.webmanifest",
    formatDetection: { telephone: false },
  };
}

export const baseViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#232422",
};
