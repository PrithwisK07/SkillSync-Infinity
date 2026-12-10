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
    return () => stops.forEach((stop) => stop());
  }, []);
  return null;
}
