"use client";

import { useEffect } from "react";
import { startPage } from "@/lib/shared/static-page";

/** An article page arrives complete from the server; this only adds the small behaviours. Renders nothing. */
export default function ArticleEngine() {
  useEffect(
    () =>
      startPage(false, (view) => {
        view.querySelectorAll<HTMLElement>("[data-goto]").forEach((b) => {
          b.onclick = () => document.getElementById(b.dataset.goto!)?.scrollIntoView();
        });
      }),
    [],
  );
  return null;
}
