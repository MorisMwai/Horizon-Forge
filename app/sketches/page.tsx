import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { showUnapproved } from "@/lib/case-studies";
import { FlowMark, MonogramMark, WordmarkMark, WordmarkSmall } from "@/components/sketches/LogoOptions";

/**
 * Preview-only sketch page. Built only on Vercel preview deployments or with SHOW_UNAPPROVED=1;
 * scripts/prune-placeholder.mjs deletes it from every other build. Not in the nav or sitemap.
 */
export const metadata: Metadata = {
  title: "Sketches (preview only)",
  robots: { index: false, follow: false },
};

type Option = {
  n: number;
  name: string;
  note: string;
  header: React.ReactNode;
  small: React.ReactNode;
  smallLarge: React.ReactNode;
};

const options: Option[] = [
  {
    n: 1,
    name: "Monogram",
    note: "M over a mirrored W, each one zigzag stroke, in an accent tile. Reads as initials; the tile keeps it solid at 16 px.",
    header: <MonogramMark size={28} />,
    small: <MonogramMark size={16} small />,
    smallLarge: <MonogramMark size={64} small />,
  },
  {
    n: 2,
    name: "Wordmark",
    note: "Lowercase “moris” with the dot of the i drawn as a square accent node. At 16 px the i alone carries it.",
    header: <WordmarkMark size={22} />,
    small: <WordmarkSmall size={16} />,
    smallLarge: <WordmarkSmall size={64} />,
  },
  {
    n: 3,
    name: "Flow path M",
    note: "One stroke through five vertices with a node on each; the last node is filled, like the Output node in the hero motif. The 16 px cut uses thicker strokes and nodes.",
    header: <FlowMark size={28} />,
    small: <FlowMark size={16} small />,
    smallLarge: <FlowMark size={64} small />,
  },
];

function Panel({ option, theme }: { option: Option; theme: "light" | "dark" }) {
  return (
    <div className={`theme-${theme} rounded-lg border border-border bg-background p-4 text-foreground`}>
      <p className="font-mono text-label uppercase text-muted-foreground">{theme}</p>

      {/* Header mock at real size. The name stays real text; the link would be labelled Home. */}
      <div className="mt-3 flex h-16 items-center justify-between rounded-md border border-border bg-background px-4">
        <span className="flex items-center gap-3">
          {option.header}
          {option.n !== 2 ? <span className="font-mono text-small font-medium tracking-tight">Moris Mwai Wachira</span> : null}
        </span>
        <span className="text-small text-muted-foreground">About · Work · Contact</span>
      </div>

      {/* Browser tab mock with the 16 px favicon at real size. */}
      <div className="mt-4 flex items-end gap-6">
        <div className="flex h-8 w-48 items-center gap-2 rounded-t-md border border-b-0 border-border bg-card px-3 text-label text-card-foreground">
          {option.small}
          <span className="truncate">Moris Mwai Wachira</span>
        </div>
        <div className="flex items-center gap-3 text-label text-muted-foreground">
          {option.smallLarge}
          <span>16 px cut, shown at 4x</span>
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

      <section aria-labelledby="logo-heading" className="mt-12">
        <h2 id="logo-heading" className="text-h2 font-semibold tracking-tight">
          Logo options
        </h2>
        <p className="mt-2 max-w-2xl text-body text-muted-foreground">
          Each option at header size and at 16 px, in both themes. Geometry and theme colours only.
        </p>
        <div className="mt-8 space-y-12">
          {options.map((o) => (
            <div key={o.n}>
              <h3 className="text-h3 font-semibold">
                {o.n}. {o.name}
              </h3>
              <p className="mt-1 max-w-2xl text-small text-muted-foreground">{o.note}</p>
              <div className="mt-4 grid gap-4 lg:grid-cols-2">
                <Panel option={o} theme="light" />
                <Panel option={o} theme="dark" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
