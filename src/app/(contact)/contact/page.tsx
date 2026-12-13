import ContactNav from "@/components/contact/ContactNav";
import ContactHero from "@/components/contact/ContactHero";
import ContactForm from "@/components/contact/ContactForm";
import ContactAside from "@/components/contact/ContactAside";
import ContactFaq from "@/components/contact/ContactFaq";
import ContactEngine from "@/components/contact/ContactEngine";
import SiteFooter from "@/components/shared/SiteFooter";
import JsonLd from "@/components/shared/JsonLd";
import { breadcrumbs, contactPage, organization } from "@/lib/structured-data";

export default function ContactPage() {
  return (
    <>
      <JsonLd data={[organization, contactPage, breadcrumbs([["Home", "/"], ["Contact", "/contact"]])]} />
      <ContactNav />
      <main id="top">
        <ContactHero />
        <section className="touch" id="enquire" aria-label="Send us an enquiry">
          <ContactForm />
          <ContactAside />
        </section>
        <ContactFaq />
        <SiteFooter page="contact" />
      </main>
      <ContactEngine />
    </>
  );
}
