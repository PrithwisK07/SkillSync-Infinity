"use client";

import { useEffect } from "react";
import { initSmoothScroll } from "@/lib/home/smooth-scroll";
import { initIntro } from "@/lib/home/intro";

type Init = () => () => void;

/** Everything below the first screen is loaded as its own chunk and started in its own task, in the original order.
 *  The loader, hero and smooth scrolling start at once; the rest follows within a few frames, behind the loader.
 *  Splitting the start-up this way removes one long main-thread task (lower Total Blocking Time) and keeps
 *  gsap's timeline, Lenis and the first paint responsive. */
const DEFERRED: (() => Promise<Init>)[] = [
  () => import("@/lib/home/globe").then((m) => m.initGlobe),
  () => import("@/lib/home/services").then((m) => m.initServices),
  () => import("@/lib/home/nav").then((m) => m.initNav),
  () => import("@/lib/home/discs").then((m) => m.initDiscs),
  () => import("@/lib/home/team").then((m) => m.initTeam),
  () => import("@/lib/home/layers").then((m) => m.initLayers),
  () => import("@/lib/home/footer").then((m) => m.initFooter),
];

const nextTask = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

export default function HomeEngine() {
  useEffect(() => {
    let cancelled = false;
    const stops: (() => void)[] = [];
    const run = (init: Init) => {
      try {
        stops.push(init());
      } catch (err) {
        // a failing engine is logged and does not stop the others, like separate <script> tags
        console.error(err);
      }
    };

    run(initSmoothScroll);
    run(initIntro);

    // fetch every chunk straight away, run them one task at a time
    const loading = DEFERRED.map((load) => load());
    (async () => {
      for (const pending of loading) {
        await nextTask();
        if (cancelled) return;
        try {
          run(await pending);
        } catch (err) {
          console.error(err);
        }
      }
    })();

    return () => {
      cancelled = true;
      stops.reverse().forEach((stop) => stop());
    };
  }, []);
  return null;
}
