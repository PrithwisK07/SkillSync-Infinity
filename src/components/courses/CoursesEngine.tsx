"use client";

import { useEffect } from "react";
import { initCourses } from "@/lib/courses/engine";
import { initDropdowns } from "@/lib/shared/dropdowns";
import { initMotion } from "@/lib/shared/motion";

/** Starts the Courses page: router/views first, then the custom dropdowns and the motion layer
 *  (same order as the original page). Renders nothing. */
export default function CoursesEngine() {
  useEffect(() => {
    const stops = [initCourses(), initDropdowns(), initMotion()];
    // the engine has drawn the page: show the footer (hidden until now so it does not jump down as the page fills in)
    document.documentElement.classList.add("ready");
    return () => {
      document.documentElement.classList.remove("ready");
      stops.forEach((stop) => stop());
    };
  }, []);
  return null;
}
