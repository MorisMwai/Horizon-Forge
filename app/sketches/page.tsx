import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { caseStudies, showUnapproved } from "@/lib/case-studies";
import {
  BankRecSketch,
  HeroSampleNarrow,
  HeroSampleWide,
  MedicalSketch,
  PaymentsSketch,
  ReportingSketch,
  WinjoSketch,
} from "@/components/sketches/StudySketches";

/**
 * Preview-only sketch page. Built only on Vercel preview deployments or with SHOW_UNAPPROVED=1;
 * scripts/prune-placeholder.mjs deletes it from every other build. Not in the nav or sitemap.
 */
export const metadata: Metadata = {
  title: "Sketches (preview only)",
  robots: { index: false, follow: false },
};

const sketchFor: Record<string, () => React.ReactNode> = {
  "medical-claims-document-processing": MedicalSketch,
  "daily-payments-reconciliation": PaymentsSketch,
  "taking-over-a-live-bank-reconciliation-system": BankRecSketch,
  "operational-reporting-and-data-engineering": ReportingSketch,
  winjo: WinjoSketch,
};

type Pattern = "Split" | "Stacked" | "Centered";

const layoutMap: { section: string; pattern: Pattern; columns: string; reason: string; vsSuggestion?: string }[] = [
  {
    section: "Hero",
    pattern: "Stacked",
    columns: "Text 1 to 8, sample 1 to 10, left aligned",
    reason: "A two-sentence hook reads better left aligned than centered, and the sample needs width to show the flow.",
  },
  {
    section: "About and How I work",
    pattern: "Split",
    columns: "Heading 1 to 4, prose 5 to 12",
    reason: "Long prose. The split keeps lines near 65 characters and the heading in view.",
  },
  {
    section: "Tools",
    pattern: "Stacked",
    columns: "Heading 1 to 8, tiers 1 to 12, 3 tiles a row",
    reason: "Twelve short items in two tiers. Full width shows each tier in two rows instead of three.",
    vsSuggestion: "Agrees. Tools becomes its own subsection under About.",
  },
  {
    section: "Work",
    pattern: "Stacked",
    columns: "Heading 1 to 8, cards 1 to 12, 2 a row, first card spans both",
    reason: "The sketches need width. Five cards is odd, so the first runs full width with its sketch beside the text.",
    vsSuggestion: "Agrees. Medical claims leads (your pick).",
  },
  {
    section: "Experience",
    pattern: "Split",
    columns: "Heading 1 to 4 (sticky), timeline 5 to 12",
    reason: "A dated timeline reads top to bottom; the heading stays put while it scrolls.",
    vsSuggestion: "Agrees.",
  },
  {
    section: "Certifications",
    pattern: "Split",
    columns: "Heading 1 to 4, 2 by 2 cards 5 to 12",
    reason:
      "Only four certificates. Stacked would leave a thin row of four across the page, and it would make three patterns in a row at the bottom (split, stacked, centered). Split keeps it with Experience as one track record block.",
    vsSuggestion: "Differs from your first suggestion; you approved split.",
  },
  {
    section: "Contact",
    pattern: "Centered",
    columns: "Columns 3 to 10, text centered",
    reason: "One action and a short line. Centered marks the end of the page.",
    vsSuggestion: "Agrees. The footer keeps its email block too (your call).",
  },
  {
    section: "Footer",
    pattern: "Split",
    columns: "Mark and name 1 to 7, icons and © 8 to 12",
    reason: "Already built this way in Step F.",
  },
];

function Panel({ theme, children }: { theme: "light" | "dark"; children: React.ReactNode }) {
  return (
    <div className={`theme-${theme} rounded-lg border border-border bg-background p-4 text-foreground`}>
      <p className="mb-3 font-mono text-label uppercase text-muted-foreground">{theme}</p>
      {children}
    </div>
  );
}

function CardMock({ slug }: { slug: string }) {
  const s = caseStudies.find((c) => c.slug === slug);
  const Sketch = sketchFor[slug];
  if (!s || !Sketch) return null;
  return (
    <div className="rounded-lg border border-border bg-card p-5 text-card-foreground">
      <div className="rounded-md border border-border bg-background p-3">
        <Sketch />
      </div>
      <p className="mt-2 flex items-center gap-2 font-mono text-label text-muted-foreground">
        <span aria-hidden className="inline-block h-2 w-4 rounded-sm bg-flow-highlight" />
        Control point
      </p>
      <p className="mt-4 font-mono text-label uppercase text-muted-foreground">{s.setting}</p>
      <h3 className="mt-2 text-h3 font-semibold">{s.title}</h3>
      <span className="mt-3 inline-flex items-center gap-1.5 text-small font-medium text-primary">
        Read the case study
        <ArrowRight aria-hidden className="size-4" />
      </span>
    </div>
  );
}

function FeaturedMock() {
  const s = caseStudies.find((c) => c.slug === "medical-claims-document-processing");
  if (!s) return null;
  return (
    <div className="grid gap-4">
      <div className="grid gap-6 rounded-lg border border-border bg-card p-5 text-card-foreground md:grid-cols-12 md:items-center">
        <div className="rounded-md border border-border bg-background p-3 md:col-span-7">
          <MedicalSketch />
        </div>
        <div className="md:col-span-5">
          <p className="font-mono text-label uppercase text-muted-foreground">{s.setting}</p>
          <h3 className="mt-2 text-h3 font-semibold">{s.title}</h3>
          <p className="mt-2 text-body text-muted-foreground">{s.summary}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-small font-medium text-primary">
            Read the case study
            <ArrowRight aria-hidden className="size-4" />
          </span>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <CardMock slug="daily-payments-reconciliation" />
        <CardMock slug="taking-over-a-live-bank-reconciliation-system" />
      </div>
    </div>
  );
}

function HeroMock() {
  return (
    <div>
      <p className="text-h3 font-semibold tracking-tight">Bots are the easy part.</p>
      <div className="mt-4 rounded-lg border border-border bg-card p-4">
        <div className="md:hidden">
          <HeroSampleNarrow />
        </div>
        <div className="hidden md:block">
          <HeroSampleWide />
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-small text-foreground">
            5 exported, 2 checked by a person
            <span className="block text-label text-muted-foreground">Illustration, not live data</span>
          </p>
          <span className="inline-flex min-h-11 items-center rounded-md border border-border px-4 text-small font-medium">
            Replay
          </span>
        </div>
      </div>
    </div>
  );
}

export default function SketchesPage() {
  if (!showUnapproved) notFound();
  return (
    <main id="main" className="mx-auto max-w-content px-gutter py-section">
      <p className="font-mono text-label uppercase text-muted-foreground">Preview only. Not in production.</p>
      <h1 className="mt-3 text-h1 font-semibold tracking-tight">Sketches</h1>
      <p className="mt-3 max-w-2xl text-body text-muted-foreground">
        Step C1. Static concept sketches and a layout map, for review before anything is built into the site.
      </p>

      <section aria-labelledby="layout-heading" className="mt-16">
        <h2 id="layout-heading" className="text-h2 font-semibold tracking-tight">
          Layout map
        </h2>
        <p className="mt-2 max-w-2xl text-body text-muted-foreground">
          One 12-column grid and one spacing scale for every section. Below 768 px every section is one column. Column
          numbers are for 768 px and up.
        </p>
        <div className="mt-6 overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[40rem] text-left text-small">
            <thead className="bg-muted text-muted-foreground">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">Section</th>
                <th scope="col" className="px-4 py-3 font-medium">Pattern</th>
                <th scope="col" className="px-4 py-3 font-medium">Columns</th>
                <th scope="col" className="px-4 py-3 font-medium">Reason</th>
                <th scope="col" className="px-4 py-3 font-medium">Against your suggestion</th>
              </tr>
            </thead>
            <tbody>
              {layoutMap.map((r) => (
                <tr key={r.section} className="border-t border-border align-top">
                  <th scope="row" className="px-4 py-3 font-medium">{r.section}</th>
                  <td className="px-4 py-3 font-mono">{r.pattern}</td>
                  <td className="px-4 py-3 text-muted-foreground">{r.columns}</td>
                  <td className="px-4 py-3 text-muted-foreground">{r.reason}</td>
                  <td className="px-4 py-3 text-muted-foreground">{r.vsSuggestion ?? "No suggestion given."}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-2xl text-small text-muted-foreground">
          Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64 px inside sections; section gap from the existing{" "}
          <code className="font-mono">--space-section</code> token (64 to 112 px).
        </p>
      </section>

      <section aria-labelledby="hero-heading" className="mt-16">
        <h2 id="hero-heading" className="text-h2 font-semibold tracking-tight">
          Hero: Run a sample (final state)
        </h2>
        <p className="mt-2 max-w-2xl text-body text-muted-foreground">
          What shows without JavaScript, under reduced motion, and after a run. The flow turns vertical under 768 px.
        </p>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <Panel theme="light">
            <HeroMock />
          </Panel>
          <Panel theme="dark">
            <HeroMock />
          </Panel>
        </div>
      </section>

      <section aria-labelledby="work-heading" className="mt-16">
        <h2 id="work-heading" className="text-h2 font-semibold tracking-tight">
          Work section: lead card
        </h2>
        <p className="mt-2 max-w-2xl text-body text-muted-foreground">
          Medical claims leads at full width with its sketch beside the text; the rest follow two a row. One column on
          phones.
        </p>
        <div className="mt-6 grid gap-4">
          <Panel theme="light">
            <FeaturedMock />
          </Panel>
          <Panel theme="dark">
            <FeaturedMock />
          </Panel>
        </div>
      </section>

      <section aria-labelledby="cards-heading" className="mt-16">
        <h2 id="cards-heading" className="text-h2 font-semibold tracking-tight">
          Case-study card sketches
        </h2>
        <p className="mt-2 max-w-2xl text-body text-muted-foreground">
          One per card, also used at the top of each study page. Same drawing-sheet language for all five: a dot grid,
          registration marks, a figure tag, ports where lines meet nodes. The primary color marks only the control point each system was
          designed around: the field sent for review, the row carried forward, the zero difference, the drill to detail,
          the lock at kickoff. Labels are synthetic.
        </p>
        <div className="mt-6 space-y-10">
          {Object.keys(sketchFor).map((slug) => (
            <div key={slug} className="grid gap-4 lg:grid-cols-2">
              <Panel theme="light">
                <CardMock slug={slug} />
              </Panel>
              <Panel theme="dark">
                <CardMock slug={slug} />
              </Panel>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
