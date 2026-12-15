import { Cog, FileCheck2, Zap } from "lucide-react";

const nodes = [
  { label: "Trigger", Icon: Zap },
  { label: "Process", Icon: Cog },
  { label: "Output", Icon: FileCheck2 },
];

/**
 * Small trigger, process, output motif under the hero line. Pure CSS: it draws in once,
 * starting after the headline has painted, and is static under prefers-reduced-motion.
 * Transform and opacity only.
 */
export function HeroFlow() {
  return (
    <div role="img" aria-label="Trigger, process, output" className="mt-10 flex max-w-md items-center">
      {nodes.map(({ label, Icon }, i) => (
        <div key={label} className="contents">
          {i > 0 ? (
            <span
              aria-hidden
              style={{ animationDelay: `${450 + i * 180 - 90}ms` }}
              className="h-px flex-1 origin-left bg-flow-line motion-safe:animate-[draw-x_var(--duration-slow)_var(--ease-out)_both]"
            />
          ) : null}
          <span
            aria-hidden
            style={{ animationDelay: `${450 + i * 180}ms` }}
            className={`flex items-center gap-2 rounded-md border ${i === nodes.length - 1 ? "border-flow-highlight" : "border-flow-node-border"} bg-flow-node px-3 py-1.5 font-mono text-label text-flow-label motion-safe:animate-[rise-in_var(--duration-base)_var(--ease-out)_both]`}
          >
            <Icon className="size-3.5 text-primary" />
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
