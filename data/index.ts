import { siteConfig } from "@/site.config";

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
  /** Shown when a role within an entry belongs to a different organisation. */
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
  issued: string;
  expires?: string;
  /** Public verification page. Only list credentials that have one. */
  verifyUrl: string;
};

/** To add a certification, add one entry here. Newest first. */
export const certifications: Certification[] = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    issued: "May 2025",
    expires: "May 2028",
    verifyUrl: "https://www.credly.com/badges/f4a0758f-87dc-4a1e-b089-b589d4df9d33",
  },
  {
    name: "AWS re/Start Graduate",
    issuer: "Amazon Web Services",
    issued: "May 2025",
    verifyUrl: "https://www.credly.com/badges/b8fff847-4197-4250-95dc-7b1765eb74d5",
  },
  {
    name: "UiPath Certified Professional Specialized AI Associate",
    issuer: "UiPath",
    issued: "Jan 2025",
    expires: "Jan 2028",
    verifyUrl: "https://credentials.uipath.com/d8f07e73-6982-47fc-8c78-4d6e9bda0c56",
  },
  {
    name: "McKinsey.org Forward Program",
    issuer: "McKinsey.org",
    issued: "Jul 2024",
    verifyUrl: "https://www.credly.com/badges/5509fad8-4a53-4d1b-98cb-da8a750c6d40",
  },
];

export const socialMedia = [
  {
    id: 1,
    name: "GitHub",
    img: "/git.svg",
    link: siteConfig.links.github,
  },
  {
    id: 2,
    name: "LinkedIn",
    img: "/link.svg",
    link: siteConfig.links.linkedin,
  },
];
