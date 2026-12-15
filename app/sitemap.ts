import type { MetadataRoute } from "next";

import { caseStudies } from "@/lib/case-studies";
import { siteConfig } from "@/site.config";

export const dynamic = "force-static";

/** Home plus approved case studies only. Unapproved studies never appear, even on preview. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    ...caseStudies
      .filter((s) => s.approved)
      .map((s) => ({ url: `${base}/work/${s.slug}`, changeFrequency: "yearly" as const, priority: 0.7 })),
  ];
}
