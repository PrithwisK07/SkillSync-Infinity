"use client";

import { useEffect } from "react";
import { initSmoothScroll } from "@/lib/home/smooth-scroll";
import { initIntro } from "@/lib/home/intro";
import { initGlobe } from "@/lib/home/globe";
import { initServices } from "@/lib/home/services";
import { initNav } from "@/lib/home/nav";
import { initDiscs } from "@/lib/home/discs";
import { initTeam } from "@/lib/home/team";
import { initLayers } from "@/lib/home/layers";
import { initFooter } from "@/lib/home/footer";

/** Runs the home page's animation engines once the markup is in the document, in the same order the
 *  original page ran its scripts. A failing engine is logged and does not stop the others. */
const ENGINES = [initSmoothScroll, initIntro, initGlobe, initServices, initNav, initDiscs, initTeam, initLayers, initFooter];

export default function HomeEngine() {
  useEffect(() => {
    const stops = ENGINES.map((init) => {
      try {
        return init();
      } catch (err) {
        console.error(err);
        return () => {};
      }
    });
    return () => stops.reverse().forEach((stop) => stop());
  }, []);
  return null;
}
