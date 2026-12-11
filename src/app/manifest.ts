import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SkillSync Infinity",
    short_name: "SkillSync",
    description: "Edtech platform and digital marketing agency. Learn. Build. Grow.",
    start_url: "/",
    display: "standalone",
    background_color: "#e6e7e4",
    theme_color: "#232422",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
