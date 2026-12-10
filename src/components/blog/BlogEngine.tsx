"use client";

import { useEffect } from "react";
import { initBlog } from "@/lib/blog/engine";
import { initDropdowns } from "@/lib/shared/dropdowns";
import { initMotion } from "@/lib/shared/motion";

/** Starts the Journal: the router/views first, then the custom dropdowns and the motion layer
 *  (same order as the original page). Renders nothing. */
export default function BlogEngine() {
  useEffect(() => {
    const stops = [initBlog(), initDropdowns(), initMotion()];
    return () => stops.forEach((stop) => stop());
  }, []);
  return null;
}
