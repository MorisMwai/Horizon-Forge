import type { MetadataRoute } from "next";

import { siteConfig } from "@/site.config";

export const dynamic = "force-static";

/** Icons come from brand/mark.svg via scripts/build-icons.mjs. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: "Moris",
    description: siteConfig.title,
    start_url: "/",
    display: "browser",
    background_color: "#0e1016",
    theme_color: "#0e1016",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
