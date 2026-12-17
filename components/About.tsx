import { howIWork } from "@/data/how-i-work";
import { HowIWork } from "@/components/HowIWork";
import { ScrollRow } from "@/components/ScrollRow";
import { tiers, toolsInTier } from "@/data/tools";
import { GlyphWatermark, isWideGlyph, ToolGlyph } from "@/components/ToolGlyph";

export default function About() {
  const stages = howIWork();
  return (
    <section id="about" aria-labelledby="about-heading" className="border-t border-border py-section">
      <div className="grid gap-stack md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
        <h2 id="about-heading" className="text-h2 font-semibold tracking-tight">
          About
        </h2>

        <div className="space-y-5 text-body text-muted-foreground">
          <p>
            I started out building web applications in Angular and .NET Core. That background
            still shapes how I work: I treat automation as software, with clear ownership, version
            control and a plan for what happens when something changes, not as a recording that
            breaks on the next screen update.
          </p>
          <p>
            Today I design and deliver automation with UiPath, Microsoft Power Platform and
            Python. The part I care about most is the design
            before the build: what should be a bot and what should be an API call, where a person
            stays in the loop, and how the whole thing is monitored once it is live.
          </p>
          <p>
            Some of it is intelligent automation: document models that classify claim documents,
            extract their fields and send low-confidence fields to a person to check.
          </p>
          <p>
            Currently exploring agentic automation, where a model chooses the next step itself. I
            have not delivered any yet.
          </p>
        </div>
      </div>

      {stages.length > 0 ? (
        <div className="mt-16">
          <h3 id="how-heading" className="font-mono text-label uppercase text-muted-foreground">
            How I work
          </h3>
          <p className="mt-3 max-w-2xl text-body text-muted-foreground">
            Every automation goes through the same stages, and it goes through them more than
            once. I deliver in small increments: each pass ends in monitoring, and what it shows
            starts the next pass. At each stage, the practice I follow and the pitfall it stops.
          </p>
          <HowIWork stages={stages} />
        </div>
      ) : null}

      <div className="mt-16">
        <h3 id="tools-heading" className="font-mono text-label uppercase text-muted-foreground">
          Tools I work with
        </h3>
        <div aria-labelledby="tools-heading" role="group" className="mt-6 grid gap-8">
          {tiers.map((tier) => (
            <ScrollRow
              key={tier.id}
              label={`${tier.name} tools`}
              heading={<h4 className="text-small font-semibold text-foreground">{tier.name}</h4>}
            >
                {toolsInTier(tier.id).map((tool) => (
                  <li
                    key={tool.name}
                    className="lift group relative flex w-[80%] shrink-0 snap-start items-start min-h-[6.125rem] sm:w-[calc(50%-0.375rem)] sm:min-h-[5.25rem] lg:w-[calc((100%-1.5rem)/3)] lg:min-h-[6.125rem] xl:min-h-[5.25rem] gap-3 overflow-hidden rounded-lg border border-border bg-card px-4 py-3 text-card-foreground motion-safe:transition-[border-color,box-shadow] motion-safe:duration-base hover:border-primary/60 hover:shadow-[0_8px_24px_-12px_hsl(var(--primary)/0.35)]"
                  >
                    {tool.icon ? null : <GlyphWatermark glyph={tool.glyph} />}
                    <span className="relative mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-foreground motion-safe:transition-colors motion-safe:duration-base group-hover:text-primary">
                      {tool.icon ? (
                        // Official icon, unaltered: no recolor, crop or rotation (Microsoft's icon terms).
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={tool.icon} alt="" width={20} height={20} loading="lazy" decoding="async" className="size-5" />
                      ) : (
                        <ToolGlyph glyph={tool.glyph} className={isWideGlyph(tool.glyph) ? "h-auto w-6" : "size-[18px]"} />
                      )}
                    </span>
                    <span className="relative min-w-0">
                      <span className="block text-small font-medium">{tool.name}</span>
                      <span className="block text-label text-muted-foreground">{tool.use}</span>
                    </span>
                  </li>
                ))}
            </ScrollRow>
          ))}
        </div>
      </div>
    </section>
  );
}
