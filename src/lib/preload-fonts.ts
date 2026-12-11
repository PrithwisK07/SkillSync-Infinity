import { preload } from "react-dom";

/** Starts downloading the above-the-fold fonts as soon as the HTML is parsed (a <link rel="preload"> in <head>),
 *  instead of waiting for the CSS to be parsed and the text to need them. Cuts the font swap that shifts the layout. */
export function preloadFonts(files: string[]) {
  for (const file of files) {
    preload(`/fonts/${file}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  }
}
