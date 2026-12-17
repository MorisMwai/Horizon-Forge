import type { Glyph } from "@/components/ToolGlyph";
import { visibleCaseStudies, visibleSmallerAutomationsNote } from "@/lib/case-studies";

const hasWork = visibleCaseStudies().length > 0 || visibleSmallerAutomationsNote() !== null;

/** Links are root-relative so they also work from the case study pages. */
export const navItems = [
  { name: "About", link: "/#about" },
  ...(hasWork ? [{ name: "Work", link: "/#work" }] : []),
  { name: "Experience", link: "/#experience" },
  { name: "Certifications", link: "/#certifications" },
  { name: "Contact", link: "/#contact" },
];

export type Role = {
  title: string;
  /** Shown when a role within an entry belongs to a different organization. */
  org?: string;
  period: string;
};

export type ExperienceEntry = {
  org: string;
  /** Client the work was delivered for, if different from the employer. */
  client?: string;
  role: string;
  type: "Full-time" | "Contract";
  period: string;
  summary: string;
  /** Earlier roles inside the same entry, newest first. */
  progression?: Role[];
};

/** Newest first. No figures here: numbers live in the CV only. */
export const experience: ExperienceEntry[] = [
  {
    org: "CIC Group",
    role: "Senior Process Automation Engineer",
    type: "Full-time",
    period: "Mar 2026 – Present",
    summary:
      "I design, build and support automation for a financial services group's finance and operations teams, from process discovery through to production, using UiPath, Microsoft Power Platform and Python.",
  },
  {
    org: "Tezza Business Solutions",
    client: "KCB",
    role: "Robotic Process Automation Consultant",
    type: "Contract",
    period: "Feb 2026 – Mar 2026",
    summary:
      "A short contract with a bank's automation team, working on how its UiPath solutions are designed, reviewed and extended.",
  },
  {
    org: "The Jitu, later Griffin Global Technologies",
    role: "Associate Engineer",
    type: "Full-time",
    period: "Jul 2023 – Feb 2026",
    summary:
      "I joined as a .NET trainee, moved into UiPath through an apprenticeship and an internship, and then worked as an Associate Engineer. That role covered UiPath and Power Platform automation, Power BI reporting on SQL Server, and the source control and release setup around them.",
    progression: [
      { title: "Associate Engineer", org: "Griffin Global Technologies", period: "Feb 2024 – Feb 2026" },
      { title: "RPA Developer Intern", period: "Nov 2023 – Feb 2024" },
      { title: "UiPath RPA Associate Developer Apprentice", period: "Sep 2023 – Oct 2023" },
      { title: ".NET Full Stack Development Trainee", period: "Jul 2023 – Sep 2023" },
    ],
  },
];

export const education = [
  {
    school: "Moi University",
    degree: "BSc Computer Science",
    period: "Aug 2018 – Dec 2023",
  },
];

export type Certification = {
  /** Exact name as shown on the issuer's verification page. */
  name: string;
  issuer: string;
  /** "Mon YYYY", as on the issuer's page. */
  issued: string;
  /** "Mon YYYY". The card is dropped from the build once this month has passed. */
  expires?: string;
  /** Public verification page. Only list credentials that have one. */
  verifyUrl: string;
  /**
   * Self-hosted badge image under public/badges/: the earner's own badge file, sent by Moris on
   * Dec 17 and shown unaltered (only resized). No hotlinking.
   */
  badge?: string;
  /** Issuer glyph for the card: a Simple Icons mark where one exists, else a generic icon. */
  glyph: Glyph;
};

/** True until the end of the expiry month. Evaluated at build time. */
export function isCurrent(c: Certification, now = new Date()): boolean {
  if (!c.expires) return true;
  const start = new Date(`1 ${c.expires}`);
  if (Number.isNaN(start.getTime())) throw new Error(`Bad expiry "${c.expires}" on ${c.name}`);
  const endOfMonth = new Date(start.getFullYear(), start.getMonth() + 1, 1);
  return now < endOfMonth;
}

/** To add a certification, add one entry here. Newest first. Expired entries are filtered out. */
const allCertifications: Certification[] = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    issued: "May 2025",
    expires: "May 2028",
    verifyUrl: "https://www.credly.com/badges/f4a0758f-87dc-4a1e-b089-b589d4df9d33",
    badge: "/badges/aws-cloud-practitioner.png",
    glyph: { generic: "cloudCog" },
  },
  {
    name: "AWS re/Start Graduate",
    issuer: "Amazon Web Services",
    issued: "May 2025",
    verifyUrl: "https://www.credly.com/badges/b8fff847-4197-4250-95dc-7b1765eb74d5",
    badge: "/badges/aws-restart-graduate.png",
    glyph: { generic: "cloud" },
  },
  {
    name: "UiPath Certified Professional Specialized AI Associate",
    issuer: "UiPath",
    issued: "Jan 2025",
    expires: "Jan 2028",
    verifyUrl: "https://credentials.uipath.com/d8f07e73-6982-47fc-8c78-4d6e9bda0c56",
    badge: "/badges/uipath-specialized-ai-associate.png",
    glyph: { brand: "uipath" },
  },
  {
    name: "Postman API Fundamentals Student Expert",
    issuer: "Postman",
    issued: "Sep 2024",
    verifyUrl: "https://badges.parchment.com/public/assertions/cKv5-YjLQ1O0hnlQwj4L4A",
    badge: "/badges/postman-api-fundamentals-student-expert.png",
    glyph: { brand: "postman" },
  },
  {
    name: "McKinsey.org Forward Program",
    issuer: "McKinsey.org",
    issued: "Jul 2024",
    verifyUrl: "https://www.credly.com/badges/5509fad8-4a53-4d1b-98cb-da8a750c6d40",
    badge: "/badges/mckinsey-forward.png",
    glyph: { generic: "school" },
  },
];

export const certifications = allCertifications.filter((c) => isCurrent(c));
