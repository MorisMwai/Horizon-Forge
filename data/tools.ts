import { logoManifest, type BrandKey } from "@/data/logo-manifest";
import { siteConfig } from "@/site.config";

export type Tool = {
  name: string;
  /** One line: what I use it for. Only claims backed by the experience and case studies. */
  use: string;
  brand: BrandKey;
};

export type ToolGroup = { name: string; tools: Tool[] };

export const toolGroups: ToolGroup[] = [
  {
    name: "Automation",
    tools: [
      { name: "UiPath", use: "Robots, Orchestrator and Document Understanding for document-heavy work", brand: "uipath" },
      { name: "Power Automate", use: "Cloud flows that add approvals and workflow around reports and apps", brand: "microsoft" },
      { name: "Power Apps", use: "Front ends where people start, review or approve automated work", brand: "microsoft" },
    ],
  },
  {
    name: "Data and Analytics",
    tools: [
      { name: "Microsoft SQL Server", use: "Staging, matching and reporting datasets", brand: "microsoft" },
      { name: "Power BI", use: "Semantic models, DAX measures and reports", brand: "microsoft" },
      { name: "PostgreSQL", use: "Storage for application data and processing results", brand: "postgresql" },
    ],
  },
  {
    name: "Cloud",
    tools: [
      { name: "Microsoft Azure", use: "Cloud services that automation workloads run on", brand: "microsoft" },
      { name: "AWS", use: "Cloud foundations, certified as a Cloud Practitioner", brand: "aws" },
      { name: "Vercel", use: "Hosting for web front ends, including this site", brand: "vercel" },
    ],
  },
  {
    name: "Engineering",
    tools: [
      { name: "Python", use: "Reconciliation engines, scheduled jobs and APIs with FastAPI", brand: "python" },
      { name: "TypeScript", use: "Web front ends with Next.js and React", brand: "typescript" },
      { name: "GitHub", use: "Source control, reviews and CI with GitHub Actions", brand: "github" },
    ],
  },
];

/** Logo file for a tool, or null when it is shown as text. */
export function toolLogo(tool: Tool): string | null {
  if (!siteConfig.showToolLogos) return null;
  const entry = logoManifest[tool.brand];
  return entry.status === "logo" && "file" in entry ? entry.file : null;
}
