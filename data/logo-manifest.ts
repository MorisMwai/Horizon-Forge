/**
 * Logo manifest. One entry per brand shown in the Tools section.
 *
 * status "logo": the brand's guidelines allow a self-hosted, unaltered logo in a list like ours.
 *   The file lives in public/logos/ exactly as downloaded from assetUrl (no recoloring).
 * status "text": the guidelines forbid it, need written permission, or leave it unclear,
 *   so the brand is shown as a text label only.
 *
 * Re-check a brand before changing its status, and update `checked`.
 *
 * Dec 17: Moris chose to show freely published marks on the Tools and Certifications cards despite
 * the statuses below. Those marks come from Simple Icons (data/brand-icons.ts) and are drawn in the
 * theme's colors; brands with no free mark (Microsoft, AWS) get a generic icon. The statuses still
 * record what each brand's own guidelines say.
 */
export type LogoStatus = "logo" | "text";

export type LogoEntry = {
  brand: string;
  /** Official source of the logo file, or of the brand's asset pack. */
  assetUrl: string | null;
  guidelinesUrl: string;
  status: LogoStatus;
  /** Path under public/ when status is "logo". */
  file?: string;
  /** Optional second official file for the dark theme (e.g. the brand's white version). */
  fileDark?: string;
  /** Why the status is what it is, in one line. */
  reason: string;
  /** ISO date the guidelines were last read. */
  checked: string;
};

export const logoManifest = {
  uipath: {
    brand: "UiPath",
    assetUrl: null,
    guidelinesUrl: "https://brandguidelines.uipath.com/",
    status: "text",
    reason: "Logo use needs UiPath's permission; no request has been approved yet.",
    checked: "2026-12-15",
  },
  microsoft: {
    brand: "Microsoft (Power Automate, Power Apps, Power BI, SQL Server, Azure)",
    assetUrl: null,
    guidelinesUrl: "https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks",
    status: "text",
    reason: "Microsoft does not allow its logos or product icons without a license; names in text are fine.",
    checked: "2026-12-15",
  },
  aws: {
    brand: "Amazon Web Services",
    assetUrl: null,
    guidelinesUrl: "https://aws.amazon.com/trademark-guidelines/",
    status: "text",
    reason: "AWS logos need a license from AWS; names in text are fine.",
    checked: "2026-12-15",
  },
  postgresql: {
    brand: "PostgreSQL",
    assetUrl: "https://www.postgresql.org/media/img/about/press/elephant.png",
    guidelinesUrl: "https://www.postgresql.org/about/policies/trademarks",
    status: "text",
    reason: "The policy says the logo should not be presented with other trademarks or logos without permission.",
    checked: "2026-12-15",
  },
  python: {
    brand: "Python",
    assetUrl: "https://www.python.org/static/community_logos/python-logo-generic.svg",
    guidelinesUrl: "https://www.python.org/psf/trademarks/",
    status: "text",
    reason:
      "Allowed unaltered with the TM symbol, but the official file is the full wordmark; cropping it to the mark would alter it.",
    checked: "2026-12-15",
  },
  typescript: {
    brand: "TypeScript",
    assetUrl: "https://www.typescriptlang.org/branding/typescript-design-assets.zip",
    guidelinesUrl: "https://www.typescriptlang.org/branding/",
    status: "logo",
    file: "/logos/typescript.svg",
    reason: "Branding page allows the blue mark for general use about yourself, unmodified and without implying endorsement.",
    checked: "2026-12-15",
  },
  github: {
    brand: "GitHub",
    assetUrl: "https://brand.github.com/GitHub_Logos.zip",
    guidelinesUrl: "https://brand.github.com/foundations/logo",
    status: "text",
    reason: "Logo use is limited to linking to GitHub or showing an integration; a tools list is not covered.",
    checked: "2026-12-15",
  },
  vercel: {
    brand: "Vercel",
    assetUrl: null,
    guidelinesUrl: "https://vercel.com/geist/brands",
    status: "text",
    reason: "Guidelines page could not be read from this build environment, so text until checked.",
    checked: "2026-12-15",
  },
} satisfies Record<string, LogoEntry>;

export type BrandKey = keyof typeof logoManifest;

/**
 * Social marks for the footer's profile links. Same rules as above: "logo" only when the brand
 * allows a self-hosted, unmodified mark as a link to your own profile; otherwise a text label.
 */
export const socialLogos = {
  github: {
    brand: "GitHub",
    assetUrl: "https://raw.githubusercontent.com/primer/octicons/main/icons/mark-github-24.svg",
    guidelinesUrl: "https://docs.github.com/en/site-policy/other-site-policies/github-logo-policy",
    status: "logo",
    file: "/logos/github-mark.svg",
    reason:
      "The logo policy allows the mark on your website to link to your GitHub account, in black or white, unmodified. File is GitHub's own mark-github icon from Primer Octicons (MIT), byte for byte.",
    checked: "2026-12-16",
  },
  linkedin: {
    brand: "LinkedIn",
    assetUrl: "https://content.linkedin.com/content/dam/me/business/en-us/amp/xbu/linkedin-revised-brand-guidelines/logos/in-logo.zip",
    guidelinesUrl: "https://brand.linkedin.com/in-logo",
    status: "logo",
    file: "/logos/linkedin-inbug-black.png",
    fileDark: "/logos/linkedin-inbug-white.png",
    reason:
      "Guidelines allow the [in] logo as a link to your profile in blue, black or white, unmodified. Files are InBug-Black.png and InBug-White.png from LinkedIn's in-logo.zip, byte for byte; black in light theme, white in dark.",
    checked: "2026-12-16",
  },
} satisfies Record<string, LogoEntry>;

