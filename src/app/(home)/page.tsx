import Loader from "@/components/home/Loader";
import HeroTrack from "@/components/home/HeroTrack";
import Toolkit from "@/components/home/Toolkit";
import Why from "@/components/home/Why";
import Services from "@/components/home/Services";
import Discs from "@/components/home/Discs";
import Team from "@/components/home/Team";
import Footer from "@/components/home/Footer";
import DiscPanel from "@/components/home/DiscPanel";
import TeamModal from "@/components/home/TeamModal";
import Layers from "@/components/home/Layers";
import TopNav from "@/components/home/TopNav";
import Menu from "@/components/home/Menu";
import HomeEngine from "@/components/home/HomeEngine";

export default function HomePage() {
  return (
    <>
      <Loader />
      <HeroTrack />
      <main data-tone="light" className="after" id="after">
        <Toolkit />
        <Why />
        <Services />
        <Discs />
        <Team />
        <Footer />
      </main>
      <DiscPanel />
      <TeamModal />
      <Layers />
      <TopNav />
      <Menu />
      <HomeEngine />
    </>
  );
}
