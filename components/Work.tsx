import { ArrowRight } from "lucide-react";

import { StudySketch } from "@/components/StudySketch";
import { clean, showUnapproved, visibleCaseStudies, visibleSmallerAutomationsNote } from "@/lib/case-studies";

export default function Work() {
  const studies = visibleCaseStudies();
  const smaller = visibleSmallerAutomationsNote();
  if (studies.length === 0 && smaller === null) return null;

  return (
    <section id="work" aria-labelledby="work-heading" className="border-t border-border py-section">
      <div className="max-w-2xl">
        <h2 id="work-heading" className="text-h2 font-semibold tracking-tight">
          Selected work
        </h2>
        {showUnapproved ? (
          <p className="mt-3 rounded-md border border-dashed border-border px-3 py-2 text-small text-muted-foreground">
            Preview build: case studies awaiting sign-off are shown here and never in production.
          </p>
        ) : null}
        <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-small text-muted-foreground">
          <span className="flex items-center gap-2">
            <span aria-hidden className="inline-block h-2 w-4 shrink-0 rounded-sm bg-flow-highlight" />
            Indigo: the control point each system is built around.
          </span>
          <span className="flex items-center gap-2">
            <span aria-hidden className="inline-block h-2 w-4 shrink-0 rounded-sm bg-flow-human" />
            Teal: where a person steps in.
          </span>
        </p>
      </div>

      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {studies.map((s, i) => {
          const lead = i === 0;
          return (
            <li key={s.slug} className={lead ? "md:col-span-2" : undefined}>
              <a
                href={`/work/${s.slug}`}
                className={`lift group grid h-full overflow-hidden rounded-lg border border-border bg-card text-card-foreground transition-colors duration-fast hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${lead ? "[--lift:1.01] md:grid-cols-12 md:items-center" : "content-start"}`}
              >
                {/* Sketch runs edge to edge on phones so its labels stay readable. */}
                <div className={`border-b border-border bg-background p-3 sm:p-4 ${lead ? "md:col-span-7 md:border-b-0 md:border-r" : ""}`}>
                  {/* Capped so labels stay near body size on wide screens. */}
                  <div className="mx-auto max-w-[26rem]">
                    <StudySketch slug={s.slug} decorative />
                  </div>
                </div>
                <div className={`p-5 ${lead ? "md:col-span-5 md:p-8" : ""}`}>
                  <p className="font-mono text-label uppercase text-muted-foreground">
                    {s.setting}
                    {!s.approved ? " · awaiting sign-off" : null}
                  </p>
                  <h3 className="mt-2 text-h3 font-semibold" style={{ viewTransitionName: `study-${s.slug}` }}>
                    {s.title}
                  </h3>
                  <p className="mt-2 text-body text-muted-foreground">{s.summary}</p>
                  {clean(s.status) ? <p className="mt-3 text-small text-muted-foreground">{clean(s.status)}</p> : null}
                  <span className="mt-4 inline-flex items-center gap-1.5 text-small font-medium text-primary">
                    Read the case study
                    <ArrowRight aria-hidden className="size-4 transition-transform duration-fast group-hover:translate-x-0.5" />
                  </span>
                </div>
              </a>
            </li>
          );
        })}
      </ul>

      {smaller ? <p className="mt-8 max-w-2xl text-body text-muted-foreground">{smaller}</p> : null}
    </section>
  );
}
