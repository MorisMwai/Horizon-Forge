import type { MetadataRoute } from "next";

import { siteConfig } from "@/site.config";

export const dynamic = "force-static";

/** Production allows crawling. Preview and local review builds ask crawlers to stay out. */
export default function robots(): MetadataRoute.Robots {
  const isProduction = process.env.VERCEL_ENV === "production";
  const base = siteConfig.url.replace(/\/$/, "");
  return isProduction
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: `${base}/sitemap.xml`, host: base }
    : { rules: { userAgent: "*", disallow: "/" } };
}
