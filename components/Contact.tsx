import { ArrowUpRight, Download, Mail } from "lucide-react";

import { siteConfig } from "@/site.config";
import { CopyEmail } from "@/components/CopyEmail";

type ContactLink = { label: string; href: string; detail: string; external: boolean };

/** Every link comes from site.config. An empty value hides its row. Plain anchors, so it works without JavaScript. */
function contactLinks(): ContactLink[] {
  const { links } = siteConfig;
  const rows: (ContactLink | null)[] = [
    links.linkedin
      ? { label: "LinkedIn", href: links.linkedin, detail: "Work history and recommendations", external: true }
      : null,
    links.github ? { label: "GitHub", href: links.github, detail: "Code, including this site", external: true } : null,
    links.cv ? { label: "CV", href: links.cv, detail: "PDF download", external: false } : null,
    links.upwork ? { label: "Upwork", href: links.upwork, detail: "Contract profile", external: true } : null,
  ];
  return rows.filter((r): r is ContactLink => r !== null);
}

const linkClass =
  "lift group flex min-h-14 items-center justify-between gap-4 rounded-lg border border-border bg-card px-4 py-3 text-card-foreground transition-colors duration-fast hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const iconClass =
  "size-4 shrink-0 text-muted-foreground transition-colors duration-fast group-hover:text-primary";

export default function Contact() {
  const email = siteConfig.contact.email;
  const rows = contactLinks();

  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-t border-border py-section">
      <div className="mx-auto max-w-2xl">
        <h2 id="contact-heading" className="text-h2 font-semibold tracking-tight md:text-center">
          Contact
        </h2>

        <div className="mt-stack">
          <p className="mx-auto max-w-prose text-body text-muted-foreground md:text-center">
            Email is the best way to reach me. If you want more background first, my LinkedIn, GitHub
            and CV are below.
          </p>

          <div className="mt-6 flex gap-3">
            <a href={`mailto:${email}`} className={`${linkClass} min-w-0 flex-1`}>
              <span className="flex min-w-0 items-center gap-3">
                <Mail aria-hidden className="size-4 shrink-0 text-primary" />
                <span className="min-w-0">
                  <span className="block text-small font-medium">Email me</span>
                  <span className="block truncate font-mono text-label text-muted-foreground">{email}</span>
                </span>
              </span>
            </a>
            <CopyEmail email={email} />
          </div>

          <ul className={`mt-3 grid gap-3 ${rows.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
            {rows.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : { download: "" })}
                  className={`${linkClass} h-full`}
                >
                  <span className="min-w-0">
                    <span className="block text-small font-medium">{l.label}</span>
                    <span className="block text-label text-muted-foreground">{l.detail}</span>
                  </span>
                  {l.external ? (
                    <ArrowUpRight aria-hidden className={iconClass} />
                  ) : (
                    <Download aria-hidden className={iconClass} />
                  )}
                  {l.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
