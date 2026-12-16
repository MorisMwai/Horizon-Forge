/**
 * Site-wide settings. Contact details and links live here, not in components.
 * An empty string or null hides the related link on the page.
 */
export const siteConfig = {
  name: "Moris Mwai Wachira",
  title: "Senior Process Automation Engineer",
  location: "Nairobi, Kenya",
  /** Public site URL. Set NEXT_PUBLIC_SITE_URL in Vercel when a custom domain is added. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://moriscode.vercel.app",
  contact: {
    email: "mwaimoris@gmail.com",
  },
  links: {
    linkedin: "https://www.linkedin.com/in/moris-m/",
    github: "https://github.com/MorisMwai",
    /** Path under public/, e.g. "/moris-mwai-cv.pdf". Null until the file is added. */
    cv: null as string | null,
    /** Optional. Leave empty to hide the Upwork link. */
    upwork: "",
  },
  /**
   * Show logos for brands whose guidelines allow it (see data/logo-manifest.ts).
   * Off: every tool is a text label, which keeps the row consistent while only one brand qualifies.
   */
  showToolLogos: false as boolean,
  /** Footer notice for the product names in data/tools.ts. Update it when that list changes. */
  trademarkNotice:
    "UiPath is a trademark of UiPath Inc. Microsoft, Azure, Power Apps, Power Automate, Power BI, SQL Server and TypeScript are trademarks of the Microsoft group of companies. AWS is a trademark of Amazon.com, Inc. or its affiliates. Python is a trademark of the Python Software Foundation. PostgreSQL is a registered trademark of the PostgreSQL Community Association. GitHub and the GitHub logo are trademarks of GitHub, Inc. LinkedIn is a trademark of LinkedIn Corporation. Vercel is a trademark of Vercel Inc. This site is not affiliated with or endorsed by any of them.",
} as const;

export type SiteConfig = typeof siteConfig;
