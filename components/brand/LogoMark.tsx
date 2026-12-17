import { markRegular } from "@/components/brand/mark-data";

/**
 * The site mark (an M drawn as a flow path), from brand/mark.svg via scripts/build-icons.mjs.
 * Decorative: whatever wraps it provides the accessible name.
 */
export function LogoMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg
      aria-hidden
      focusable="false"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={className}
      style={{ ["--mark-fg" as string]: "hsl(var(--primary))", ["--mark-accent" as string]: "hsl(var(--brand-secondary))" }}
      dangerouslySetInnerHTML={{ __html: markRegular }}
    />
  );
}
