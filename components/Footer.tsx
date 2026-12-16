import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Mail } from "lucide-react";

import { socialLogos } from "@/data/logo-manifest";
import { siteConfig } from "@/site.config";
import { BackToTop } from "@/components/BackToTop";
import { LogoMark } from "@/components/brand/LogoMark";

type Social = { key: keyof typeof socialLogos; label: string; href: string };

/** The brand's own file, inlined at build time so it can take the allowed black or white. */
function inlineMark(file: string): string {
  return readFileSync(join(process.cwd(), "public", file), "utf8")
    .replace(/<svg[^>]*>/, "")
    .replace(/<\/svg>\s*$/, "");
}

const tile =
  "lift flex size-11 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors duration-fast hover:border-primary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default function Footer() {
  const { linkedin, github, upwork } = siteConfig.links;
  const email = siteConfig.contact.email;
  const socials: Social[] = [
    ...(linkedin ? [{ key: "linkedin" as const, label: "LinkedIn", href: linkedin }] : []),
    ...(github ? [{ key: "github" as const, label: "GitHub", href: github }] : []),
  ];

  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-content gap-8 px-gutter py-12 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <p className="flex items-center gap-3 font-mono text-small font-medium tracking-tight text-foreground">
            <LogoMark size={24} />
            {siteConfig.name}
          </p>
          <p className="mt-4 max-w-md text-body text-muted-foreground">Email is the quickest way to reach me.</p>
          <a
            href={`mailto:${email}`}
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-4 text-small font-medium text-primary-foreground transition-opacity duration-fast hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Mail aria-hidden className="size-4" />
            {email}
          </a>
        </div>

        <div className="flex flex-col gap-4 md:col-span-5 md:items-end">
          <ul className="flex items-center gap-2">
            {socials.map((s) => {
              const logo = socialLogos[s.key];
              const name = `${s.label} profile, opens in a new tab`;
              return (
                <li key={s.key}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={logo.status === "logo" ? name : undefined}
                    className={logo.status === "logo" ? tile : `${tile} w-auto px-3 text-small`}
                  >
                    {logo.status === "logo" && "fileDark" in logo ? (
                      // Unmodified raster files from the brand's pack: black in light theme, white in dark.
                      <>
                        {/* eslint-disable-next-line @next/next/no-img-element -- static export, file must stay byte for byte */}
                        <img src={logo.file} alt="" width={22} height={20} loading="lazy" decoding="async" className="h-5 w-auto dark:hidden" />
                        {/* eslint-disable-next-line @next/next/no-img-element -- static export, file must stay byte for byte */}
                        <img src={logo.fileDark} alt="" width={22} height={20} loading="lazy" decoding="async" className="hidden h-5 w-auto dark:block" />
                      </>
                    ) : logo.status === "logo" && "file" in logo ? (
                      // Unmodified brand file; black in light theme, white in dark, as the brand allows.
                      <svg
                        aria-hidden
                        viewBox="0 0 24 24"
                        className="size-5 fill-black dark:fill-white"
                        dangerouslySetInnerHTML={{ __html: inlineMark(logo.file) }}
                      />
                    ) : (
                      <>
                        {s.label}
                        <span className="sr-only"> profile, opens in a new tab</span>
                      </>
                    )}
                  </a>
                </li>
              );
            })}
            {/* Upwork renders only once a URL is set in site.config. */}
            {upwork ? (
              <li>
                <a href={upwork} target="_blank" rel="noopener noreferrer" className={`${tile} w-auto px-3 text-small`}>
                  Upwork<span className="sr-only"> profile, opens in a new tab</span>
                </a>
              </li>
            ) : null}
          </ul>
          <p className="text-label text-muted-foreground">
            © {new Date().getFullYear()} {siteConfig.name}
            {/* Without JavaScript the floating button never shows, so keep a plain link. */}
            <a href="#top" className="ml-4 hidden underline-offset-4 hover:text-foreground hover:underline no-js:inline">
              Back to top
            </a>
          </p>
        </div>
      </div>

      {/* Trademark and non-affiliation notice, folded to one line. */}
      <details className="mx-auto max-w-content px-gutter pb-10 text-label text-muted-foreground">
        <summary className="w-fit cursor-pointer select-none rounded-sm transition-colors duration-fast hover:text-foreground">
          Trademark notice
        </summary>
        <p className="mt-2 max-w-prose">{siteConfig.trademarkNotice}</p>
      </details>

      <BackToTop />
    </footer>
  );
}
