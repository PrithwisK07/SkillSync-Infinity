import ContactNav from "@/components/contact/ContactNav";
import ContactFaq from "@/components/contact/ContactFaq";
import ContactEngine from "@/components/contact/ContactEngine";
import CareersHero from "@/components/careers/CareersHero";
import CareersValues from "@/components/careers/CareersValues";
import CareersAreas from "@/components/careers/CareersAreas";
import CareersForm from "@/components/careers/CareersForm";
import CareersAside from "@/components/careers/CareersAside";
import CareersLearn from "@/components/careers/CareersLearn";
import SiteFooter from "@/components/shared/SiteFooter";
import JsonLd from "@/components/shared/JsonLd";
import { CAREERS_FAQ } from "@/data/careers";
import { breadcrumbs, careersPage, organization } from "@/lib/structured-data";

export default function CareersPage() {
  return (
    <>
      <JsonLd data={[organization, careersPage, breadcrumbs([["Home", "/"], ["Careers", "/careers"]])]} />
      <ContactNav current={null} />
      <main id="top">
        <CareersHero />
        <CareersValues />
        <CareersAreas />
        <section className="touch pin" id="apply" aria-label="Apply">
          <div className="touch-top">
            <CareersForm />
            <CareersAside />
          </div>
          <CareersLearn />
        </section>
        <ContactFaq items={CAREERS_FAQ} />
        <SiteFooter page="careers" />
      </main>
      <ContactEngine />
    </>
  );
}
