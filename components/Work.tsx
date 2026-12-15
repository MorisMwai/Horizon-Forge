import { ArrowRight } from "lucide-react";

import { showUnapproved, visibleCaseStudies, visibleSmallerAutomations } from "@/lib/case-studies";

export default function Work() {
  const studies = visibleCaseStudies();
  const smaller = visibleSmallerAutomations();
  if (studies.length === 0 && smaller.length === 0) return null;

  return (
    <section id="work" aria-labelledby="work-heading" className="border-t border-border py-section">
      <div className="grid gap-stack md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
        <div>
          <h2 id="work-heading" className="text-h2 font-semibold tracking-tight">
            Selected work
          </h2>
          {showUnapproved ? (
            <p className="mt-3 rounded-md border border-dashed border-border px-3 py-2 text-small text-muted-foreground">
              Preview build: case studies awaiting sign-off are shown here and never in production.
            </p>
          ) : null}
        </div>

        <div>
          <ul className="grid gap-3">
            {studies.map((s) => (
              <li key={s.slug}>
                <a
                  href={`/work/${s.slug}`}
                  className="group block rounded-lg border border-border bg-card p-5 text-card-foreground transition-colors duration-fast hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <p className="font-mono text-label uppercase text-muted-foreground">
                    {s.setting}
                    {!s.approved ? " · awaiting sign-off" : null}
                  </p>
                  <h3 className="mt-2 text-h3 font-semibold">{s.title}</h3>
                  <p className="mt-2 text-body text-muted-foreground">{s.summary}</p>
                  <p className="mt-3 text-small text-muted-foreground">{s.status}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-small font-medium text-primary">
                    Read the case study
                    <ArrowRight aria-hidden className="size-4 transition-transform duration-fast group-hover:translate-x-0.5" />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          {smaller.length > 0 ? (
            <>
              <h3 className="mt-12 font-mono text-label uppercase text-muted-foreground">Smaller automations</h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-body text-muted-foreground marker:text-border">
                {smaller.map((a) => (
                  <li key={a.text}>{a.text}</li>
                ))}
              </ul>
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
}
