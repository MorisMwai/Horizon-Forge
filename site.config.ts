/**
 * Site-wide settings. Contact details and links live here, not in components.
 * An empty string or null hides the related link on the page.
 */
export const siteConfig = {
  name: "Moris Wachira",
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
    /** Path under public/, e.g. "/moris-wachira-cv.pdf". Null until the file is added. */
    cv: null as string | null,
    /** Optional. Leave empty to hide the Upwork link. */
    upwork: "",
  },
} as const;

export type SiteConfig = typeof siteConfig;
