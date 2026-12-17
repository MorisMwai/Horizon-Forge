import type { Glyph } from "@/components/ToolGlyph";
import type { BrandKey } from "@/data/logo-manifest";

export type Tier = "day-to-day" | "familiar";

export type Tool = {
  name: string;
  /** One line: what I use it for. Only claims backed by the experience and case studies. */
  use: string;
  /** Trademark owner, for the logo manifest. Left out for concepts, such as REST APIs, that have no owner. */
  brand?: BrandKey;
  /** Brand mark where Simple Icons publishes one (CC0 file), else a generic icon. Used for the watermark. */
  glyph: Glyph;
  /**
   * Official full-color product icon under public/logos/, shown unaltered beside the name. Microsoft's
   * Power Platform and Azure icon terms forbid cropping, rotating or recoloring; AWS icons get the same
   * treatment. These never get the watermark.
   */
  icon?: string;
  /** Set by Moris per tool. Day to day: used in current work. Familiar: known, not daily. */
  tier: Tier;
};

export const tiers: { id: Tier; name: string }[] = [
  { id: "day-to-day", name: "Day to day" },
  { id: "familiar", name: "Familiar" },
];

export const tools: Tool[] = [
  // Day to day
  { name: "UiPath", use: "Robots, Orchestrator and Document Understanding for document-heavy work", brand: "uipath", glyph: { brand: "uipath" }, tier: "day-to-day" },
  { name: "Power Automate", use: "Cloud flows that add approvals and workflow around reports and apps", brand: "microsoft", glyph: { generic: "workflow" }, icon: "/logos/power-platform/power-automate.svg", tier: "day-to-day" },
  { name: "Python", use: "Reconciliation engines, scheduled jobs and APIs with FastAPI", brand: "python", glyph: { brand: "python" }, tier: "day-to-day" },
  { name: "Microsoft SQL Server", use: "Staging, matching and reporting datasets", brand: "microsoft", glyph: { generic: "database" }, tier: "day-to-day" },
  { name: "PostgreSQL", use: "Storage for application data and processing results", brand: "postgresql", glyph: { brand: "postgresql" }, tier: "day-to-day" },
  { name: "GitHub", use: "Git for version control, pull request reviews, and CI with GitHub Actions", brand: "github", glyph: { brand: "github" }, tier: "day-to-day" },
  // Familiar
  { name: "Power Apps", use: "Front ends where people start, review or approve automated work", brand: "microsoft", glyph: { generic: "app" }, icon: "/logos/power-platform/power-apps.svg", tier: "familiar" },
  { name: "Power BI", use: "Semantic models, DAX measures and reports", brand: "microsoft", glyph: { generic: "chart" }, tier: "familiar" },
  { name: "TypeScript", use: "Web front ends with Next.js and React", brand: "typescript", glyph: { brand: "typescript" }, tier: "familiar" },
  { name: "Microsoft Azure", use: "Cloud fundamentals and DevOps exposure from earlier roles", brand: "microsoft", glyph: { generic: "cloud" }, icon: "/logos/azure/azure.svg", tier: "familiar" },
  { name: "AWS", use: "Cloud foundations, certified as a Cloud Practitioner", brand: "aws", glyph: { generic: "cloudCog" }, icon: "/logos/aws/aws-cloud.svg", tier: "familiar" },
  { name: ".NET", use: "C# and VB.NET in UiPath workflows, plus earlier .NET Core APIs", brand: "microsoft", glyph: { brand: "dotnet" }, tier: "familiar" },
  { name: "REST APIs", use: "Connecting automations to business systems, tested in Postman", glyph: { generic: "api" }, tier: "familiar" },
];

export function toolsInTier(tier: Tier): Tool[] {
  return tools.filter((t) => t.tier === tier);
}
