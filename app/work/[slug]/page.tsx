import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FlowDiagram } from "@/components/FlowDiagram";
import { StudySketch, hasSketch } from "@/components/StudySketch";
import { clean, cleanList, visibleCaseStudies, type Outcome } from "@/lib/case-studies";
import { siteConfig } from "@/site.config";

export const dynamicParams = false;

/**
 * Static export needs at least one route. When no study is visible (production before any
 * sign-off), a placeholder route is generated that renders the 404 page, and
 * scripts/prune-placeholder.mjs deletes it from the export after the build.
 */
export const PLACEHOLDER_SLUG = "_none";

export function generateStaticParams() {
  const slugs = visibleCaseStudies().map((s) => ({ slug: s.slug }));
  return slugs.length > 0 ? slugs : [{ slug: PLACEHOLDER_SLUG }];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = visibleCaseStudies().find((s) => s.slug === slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      title: study.title,
      description: study.summary,
      url: `/work/${study.slug}`,
      type: "article",
      siteName: siteConfig.name,
      // A page-level openGraph replaces the root one, so the shared image is named again here.
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: `${siteConfig.name}, ${siteConfig.title}` }],
    },
    // Unapproved studies only exist on preview builds; keep them out of search either way.
    robots: study.approved ? undefined : { index: false, follow: false },
  };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-border pt-8">
      <h2 className="text-h3 font-semibold">{title}</h2>
      <div className="mt-4 space-y-3 text-body text-muted-foreground">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-border">
      {cleanList(items).map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function Outcomes({ items }: { items: Outcome[] }) {
  return (
    <ul className="space-y-3">
      {items.map((o) => (
        <li key={o.text} className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <span className="text-foreground">{clean(o.text)}</span>
          {o.source ? (
            <span className="shrink-0 font-mono text-label uppercase text-muted-foreground">{o.source}</span>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = visibleCaseStudies().find((s) => s.slug === slug);
  if (!study) notFound();

  return (
    <>
      <Header />
      <main id="main" className="bg-background">
        <article className="mx-auto max-w-content px-gutter py-section">
          {/* A full page load (not next/link) so the browser can run a cross-document view transition. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/#work"
            className="inline-flex items-center gap-1.5 rounded-sm text-small text-muted-foreground transition-colors duration-fast hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft aria-hidden className="size-4" />
            All work
          </a>

          <header className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:items-end lg:gap-12">
            <div className="max-w-3xl">
              <p className="font-mono text-label uppercase text-muted-foreground">
                {study.setting}
                {!study.approved ? " · awaiting sign-off" : null}
              </p>
              <h1 className="mt-3 text-h1 font-semibold tracking-tight" style={{ viewTransitionName: `study-${study.slug}` }}>
                {study.title}
              </h1>
              <p className="mt-4 text-h3 font-normal text-muted-foreground">{study.summary}</p>
              {clean(study.status) || clean(study.period) ? (
                <dl className="mt-6 grid gap-4 text-small sm:grid-cols-2">
                  {clean(study.status) ? (
                    <div>
                      <dt className="font-mono text-label uppercase text-muted-foreground">Status</dt>
                      <dd className="mt-1 text-foreground">{clean(study.status)}</dd>
                    </div>
                  ) : null}
                  {clean(study.period) ? (
                    <div>
                      <dt className="font-mono text-label uppercase text-muted-foreground">When</dt>
                      <dd className="mt-1 text-foreground">{clean(study.period)}</dd>
                    </div>
                  ) : null}
                </dl>
              ) : null}
            </div>
            {hasSketch(study.slug) ? (
              <figure className="rounded-lg border border-border bg-background p-3 sm:p-4">
                <StudySketch slug={study.slug} />
                <figcaption className="mt-2 flex items-center gap-2 font-mono text-label text-muted-foreground">
                  <span aria-hidden className="inline-block h-2 w-4 shrink-0 rounded-sm bg-flow-highlight" />
                  Indigo marks the control point
                </figcaption>
              </figure>
            ) : null}
          </header>

          <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <div className="space-y-10">
              <Section title="Context">
                {cleanList(study.context).map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </Section>
              <Section title="My role">
                {cleanList(study.role).map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </Section>
              <Section title="Approach">
                {cleanList(study.approach).map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </Section>
              <Section title="Key decisions">
                <Bullets items={study.decisions} />
              </Section>
              {study.variants ? (
                <Section title="Two variants, two matching strategies">
                  <p>{study.variants.intro}</p>
                  <div className="grid gap-4 pt-2 md:grid-cols-2">
                    {study.variants.items.map((v) => (
                      <div key={v.name} className="rounded-lg border border-border bg-card p-5">
                        <h3 className="text-body font-semibold text-card-foreground">{v.name}</h3>
                        <p className="mt-2 text-small">
                          <span className="font-medium text-card-foreground">Matching: </span>
                          {clean(v.matching)}
                        </p>
                        <div className="mt-3 text-small">
                          <Bullets items={v.decisions} />
                        </div>
                        <div className="mt-4 text-small">
                          <Outcomes items={v.outcomes} />
                        </div>
                        {clean(v.status) ? (
                          <p className="mt-4 text-small">
                            <span className="font-medium text-card-foreground">Status: </span>
                            {clean(v.status)}
                          </p>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </Section>
              ) : null}
              <Section title="Exceptions">
                <Bullets items={study.exceptions} />
              </Section>
              {study.outcomes.length > 0 ? (
                <Section title="Outcome">
                  <Outcomes items={study.outcomes} />
                </Section>
              ) : null}
            </div>

            <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
              <FlowDiagram steps={study.flow} label="How it flows" />
              <div>
                <h2 className="font-mono text-label uppercase text-muted-foreground">Stack</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {study.stack.map((t) => (
                    <li key={t} className="rounded-md border border-border px-2.5 py-1 text-small text-foreground">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
