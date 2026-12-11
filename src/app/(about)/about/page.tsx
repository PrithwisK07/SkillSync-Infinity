import AboutNav from "@/components/about/AboutNav";
import Hero from "@/components/about/Hero";
import WhoWeAre from "@/components/about/WhoWeAre";
import Gallery from "@/components/about/Gallery";
import Purpose from "@/components/about/Purpose";
import Marquee from "@/components/about/Marquee";
import LearningStack from "@/components/about/LearningStack";
import TeamIntro from "@/components/about/TeamIntro";
import TeamGrid from "@/components/about/TeamGrid";
import Commitments from "@/components/about/Commitments";
import Trust from "@/components/about/Trust";
import Insights from "@/components/about/Insights";
import Cta from "@/components/about/Cta";
import Cursor from "@/components/about/Cursor";
import AboutEngine from "@/components/about/AboutEngine";
import SiteFooter from "@/components/shared/SiteFooter";
import JsonLd from "@/components/shared/JsonLd";
import { aboutPage, breadcrumbs, organization } from "@/lib/structured-data";

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[organization, aboutPage, breadcrumbs([["Home", "/"], ["About", "/about"]])]} />
      <AboutNav />
      <main id="top">
        <Hero />
        <WhoWeAre />
        <Gallery />
        <Purpose />
        <Marquee />
        <LearningStack />
        <section className="duo" id="team-sec">
          <TeamIntro />
          <TeamGrid />
          <Commitments />
          <Trust />
          <Insights />
        </section>
        <Cta />
        <SiteFooter page="about" />
      </main>
      <Cursor />
      <AboutEngine />
    </>
  );
}
