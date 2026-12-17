import { AppWindow, Award, BarChart3, Cloud, CloudCog, Database, GraduationCap, Webhook, Workflow, type LucideIcon } from "lucide-react";

import { brandPaths, type BrandIcon } from "@/data/brand-icons";

/** A tool or issuer glyph: a brand mark from data/brand-icons.ts where one is freely published, else a generic icon. */
export type Glyph = { brand: BrandIcon } | { generic: keyof typeof generic };

const generic = {
  workflow: Workflow,
  database: Database,
  app: AppWindow,
  chart: BarChart3,
  cloud: Cloud,
  cloudCog: CloudCog,
  award: Award,
  school: GraduationCap,
  api: Webhook,
} satisfies Record<string, LucideIcon>;

/** Wide marks get a viewBox cropped to the artwork so they can be sized by width (see About tiles). */
const brandViewBox: Partial<Record<BrandIcon, string>> = { uipath: "0 7.4 24 9.2" };

/** True for a mark that is much wider than tall, which reads better sized by width. */
export const isWideGlyph = (glyph: Glyph) => "brand" in glyph && glyph.brand in brandViewBox;

export function ToolGlyph({ glyph, className }: { glyph: Glyph; className?: string }) {
  if ("brand" in glyph) {
    return (
      <svg viewBox={brandViewBox[glyph.brand] ?? "0 0 24 24"} aria-hidden className={className} fill="currentColor">
        <path d={brandPaths[glyph.brand]} />
      </svg>
    );
  }
  const Icon = generic[glyph.generic];
  return <Icon aria-hidden className={className} strokeWidth={1.5} />;
}

/**
 * Card watermark: the glyph large and faint in the bottom-right corner, slightly blurred, brighter
 * and turned on hover or keyboard focus inside the card. Needs `group relative overflow-hidden` on the card.
 */
export function GlyphWatermark({ glyph }: { glyph: Glyph }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute -bottom-6 -right-5 text-foreground opacity-[0.07] blur-[1.5px] motion-safe:transition-[opacity,transform,color] motion-safe:duration-base group-hover:text-primary group-hover:opacity-[0.18] group-focus-within:text-primary group-focus-within:opacity-[0.18] motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110"
    >
      <ToolGlyph glyph={glyph} className="size-28" />
    </span>
  );
}
