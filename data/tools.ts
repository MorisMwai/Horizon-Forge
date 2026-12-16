import { logoManifest, type BrandKey } from "@/data/logo-manifest";
import { siteConfig } from "@/site.config";

export type Tier = "day-to-day" | "familiar";

export type Tool = {
  name: string;
  /** One line: what I use it for. Only claims backed by the experience and case studies. */
  use: string;
  brand: BrandKey;
  /**
   * "day-to-day": the tool appears in a current CIC case study.
   * "familiar": everything else.
   */
  tier: Tier;
};

export const tiers: { id: Tier; name: string }[] = [
  { id: "day-to-day", name: "Day to day" },
  { id: "familiar", name: "Familiar" },
];

export const tools: Tool[] = [
  // Day to day
  { name: "UiPath", use: "Robots, Orchestrator and Document Understanding for document-heavy work", brand: "uipath", tier: "day-to-day" },
  { name: "Power Automate", use: "Cloud flows that add approvals and workflow around reports and apps", brand: "microsoft", tier: "day-to-day" },
  { name: "Power Apps", use: "Front ends where people start, review or approve automated work", brand: "microsoft", tier: "day-to-day" },
  { name: "Python", use: "Reconciliation engines, scheduled jobs and APIs with FastAPI", brand: "python", tier: "day-to-day" },
  { name: "Microsoft SQL Server", use: "Staging, matching and reporting datasets", brand: "microsoft", tier: "day-to-day" },
  { name: "PostgreSQL", use: "Storage for application data and processing results", brand: "postgresql", tier: "day-to-day" },
  // Familiar
  { name: "Power BI", use: "Semantic models, DAX measures and reports", brand: "microsoft", tier: "familiar" },
  { name: "TypeScript", use: "Web front ends with Next.js and React", brand: "typescript", tier: "familiar" },
  { name: "GitHub", use: "Source control, reviews and CI with GitHub Actions", brand: "github", tier: "familiar" },
  {
    name: "Microsoft Azure",
    use: "Cloud fundamentals and hands-on exposure to the DevOps side, from earlier engineering roles. Not part of my day-to-day automation work.",
    brand: "microsoft",
    tier: "familiar",
  },
  { name: "AWS", use: "Cloud foundations, certified as a Cloud Practitioner", brand: "aws", tier: "familiar" },
  { name: "Vercel", use: "Hosting for web front ends, including this site", brand: "vercel", tier: "familiar" },
];

export function toolsInTier(tier: Tier): Tool[] {
  return tools.filter((t) => t.tier === tier);
}

/** Logo file for a tool, or null when it is shown as text. */
export function toolLogo(tool: Tool): string | null {
  if (!siteConfig.showToolLogos) return null;
  const entry = logoManifest[tool.brand];
  return entry.status === "logo" && "file" in entry ? entry.file : null;
}
