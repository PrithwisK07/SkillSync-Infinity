"use client";

import { useEffect } from "react";
import { listenForBrochures, wireDetail } from "@/lib/courses/detail";
import { startPage } from "@/lib/shared/static-page";

/** The course pages arrive complete from the server; this only adds the small behaviours. Renders nothing. */
export default function CoursePageEngine({ whatsapp }: { whatsapp: string }) {
  useEffect(
    () =>
      startPage(true, (view) => {
        wireDetail(view);
        listenForBrochures(whatsapp);
      }),
    [whatsapp],
  );
  return null;
}
