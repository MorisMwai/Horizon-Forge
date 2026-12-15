import { ExternalLink } from "lucide-react";

import { certifications } from "@/data";

export default function Certifications() {
  return (
    <section id="certifications" aria-labelledby="certifications-heading" className="border-t border-border py-section">
      <div className="grid gap-stack md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
        <h2 id="certifications-heading" className="text-h2 font-semibold tracking-tight">
          Certifications
        </h2>

        <ul className="grid gap-3 sm:grid-cols-2">
          {certifications.map((c) => (
            <li key={c.verifyUrl} className="flex flex-col rounded-lg border border-border bg-card p-5 text-card-foreground">
              <div className="flex items-start gap-3">
                {c.badge ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.badge} alt="" width={48} height={48} className="size-12 shrink-0" />
                ) : null}
                <div className="min-w-0">
                  <p className="font-mono text-label uppercase text-muted-foreground">{c.issuer}</p>
                  <h3 className="mt-1 text-body font-semibold leading-snug">{c.name}</h3>
                </div>
              </div>
              <p className="mt-3 font-mono text-label text-muted-foreground">
                Issued {c.issued}
                {c.expires ? ` · Valid to ${c.expires}` : null}
              </p>
              <a
                href={c.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-6 items-center gap-1.5 self-start text-small font-medium text-primary underline-offset-4 transition-colors duration-fast hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
              >
                Verify<span className="sr-only"> {c.name} (opens in a new tab)</span>
                <ExternalLink aria-hidden className="size-3.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
