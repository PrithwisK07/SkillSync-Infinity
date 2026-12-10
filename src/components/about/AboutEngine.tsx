"use client";

import { useEffect } from "react";
import { initAbout } from "@/lib/about/engine";

/** Starts the About page behaviour once the markup is in the document. Renders nothing. */
export default function AboutEngine() {
  useEffect(() => initAbout(), []);
  return null;
}
