import type { Metadata } from "next";
import LegalNav from "@/components/legal/LegalNav";
import LegalDocument from "@/components/legal/LegalDocument";
import ContactEngine from "@/components/contact/ContactEngine";
import SiteFooter from "@/components/shared/SiteFooter";
import JsonLd from "@/components/shared/JsonLd";
import { PRIVACY } from "@/data/legal";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbs, organization } from "@/lib/structured-data";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Privacy Policy",
    description:
      "How SkillSync Infinity collects, uses and protects the details you send through its enquiry, careers and newsletter forms, and how to ask us to correct or delete them.",
    path: "/privacy",
    image: "home.jpg",
    imageAlt: "SkillSync Infinity Privacy Policy",
    keywords: ["SkillSync Infinity privacy policy","data protection India"],
  }),
};

export default function Page() {
  return (
    <>
      <JsonLd data={[organization, breadcrumbs([["Home", "/"], ["Privacy Policy", "/privacy"]])]} />
      <LegalNav />
      <main id="top">
        <LegalDocument doc={PRIVACY} />
        <SiteFooter page="privacy" />
      </main>
      <ContactEngine />
    </>
  );
}
