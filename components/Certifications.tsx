import { ExternalLink } from "lucide-react";

import { certifications } from "@/data";
import { ScrollRow } from "@/components/ScrollRow";
import { GlyphWatermark, isWideGlyph, ToolGlyph } from "@/components/ToolGlyph";

export default function Certifications() {
  return (
    <section id="certifications" aria-labelledby="certifications-heading" className="border-t border-border py-section">
      <div className="grid gap-stack md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
        <h2 id="certifications-heading" className="text-h2 font-semibold tracking-tight">
          Certifications
        </h2>

        <ScrollRow label="certifications">
          {certifications.map((c) => (
            <li
              key={c.verifyUrl}
              className="lift group relative flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-lg sm:w-[calc(45%-0.5rem)] data-[peek=true]:border-primary data-[peek=true]:shadow-[0_0_0_4px_hsl(var(--primary)/0.2)] border border-border bg-card p-5 text-card-foreground motion-safe:transition-[border-color,box-shadow] motion-safe:duration-base hover:border-primary/60 hover:shadow-[0_8px_24px_-12px_hsl(var(--primary)/0.35)]"
            >
              <GlyphWatermark glyph={c.glyph} />
              <div className="relative flex items-start gap-3">
                {c.badge ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.badge} alt="" width={56} height={56} loading="lazy" decoding="async" className="size-14 shrink-0 motion-safe:transition-transform motion-safe:duration-base motion-safe:group-hover:scale-105" />
                ) : (
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-muted text-foreground motion-safe:transition-colors motion-safe:duration-base group-hover:text-primary">
                    <ToolGlyph glyph={c.glyph} className={isWideGlyph(c.glyph) ? "h-auto w-9" : "size-6"} />
                  </span>
                )}
                <div className="min-w-0">
                  <p className="font-mono text-label uppercase text-muted-foreground">{c.issuer}</p>
                  <h3 className="mt-1 text-body font-semibold leading-snug">{c.name}</h3>
                </div>
              </div>
              <p className="relative mt-3 font-mono text-label text-muted-foreground">
                Issued {c.issued}
                {c.expires ? ` · Valid to ${c.expires}` : null}
              </p>
              <a
                href={c.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative mt-4 inline-flex min-h-6 items-center gap-1.5 self-start text-small font-medium text-primary underline-offset-4 transition-colors duration-fast hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
              >
                Verify<span className="sr-only"> {c.name} (opens in a new tab)</span>
                <ExternalLink aria-hidden className="size-3.5" />
              </a>
            </li>
          ))}
        </ScrollRow>
      </div>
    </section>
  );
}
