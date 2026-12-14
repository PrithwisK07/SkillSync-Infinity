import type { Metadata } from "next";
import LegalNav from "@/components/legal/LegalNav";
import LegalDocument from "@/components/legal/LegalDocument";
import ContactEngine from "@/components/contact/ContactEngine";
import SiteFooter from "@/components/shared/SiteFooter";
import JsonLd from "@/components/shared/JsonLd";
import { TERMS } from "@/data/legal";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbs, organization } from "@/lib/structured-data";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Terms of Use",
    description:
      "The rules for using skillsyncinfinity.com: what the site offers, how programme information and results should be read, and how disputes are handled.",
    path: "/terms",
    image: "home.jpg",
    imageAlt: "SkillSync Infinity Terms of Use",
    keywords: ["SkillSync Infinity terms of use"],
  }),
};

export default function Page() {
  return (
    <>
      <JsonLd data={[organization, breadcrumbs([["Home", "/"], ["Terms of Use", "/terms"]])]} />
      <LegalNav />
      <main id="top">
        <LegalDocument doc={TERMS} />
        <SiteFooter page="terms" />
      </main>
      <ContactEngine />
    </>
  );
}
