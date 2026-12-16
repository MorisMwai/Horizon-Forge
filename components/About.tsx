import Link from "next/link";

import { howIWork } from "@/data/how-i-work";
import { tiers, toolsInTier, toolLogo } from "@/data/tools";

export default function About() {
  const principles = howIWork();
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

      {principles.length > 0 ? (
        <div className="mt-16 grid gap-stack md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
          <h3 id="how-heading" className="font-mono text-label uppercase text-muted-foreground">
            How I work
          </h3>
          <ul aria-labelledby="how-heading" className="space-y-4">
            {principles.map((p) => (
              <li key={p.href} className="border-l-2 border-primary/60 pl-4">
                <p className="text-body text-foreground">{p.text}</p>
                <Link
                  href={p.href}
                  className="mt-1 inline-block text-small text-muted-foreground underline-offset-4 transition-colors duration-fast hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  From: {p.studyTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-16 grid gap-stack md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
        <h3 id="tools-heading" className="font-mono text-label uppercase text-muted-foreground">
          Tools I work with
        </h3>
        <div aria-labelledby="tools-heading" role="group" className="grid gap-8 sm:grid-cols-2">
          {tiers.map((tier) => (
            <div key={tier.id}>
              <h4 className="text-small font-semibold text-foreground">{tier.name}</h4>
              <ul className="mt-3 space-y-2">
                {toolsInTier(tier.id).map((tool) => {
                  const logo = toolLogo(tool);
                  return (
                    <li
                      key={tool.name}
                      className="flex items-start gap-3 rounded-lg border border-border bg-card px-4 py-3 text-card-foreground transition-colors duration-fast hover:border-primary/60"
                    >
                      {logo ? (
                        <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-logo-tile">
                          {/* Unaltered brand file, self-hosted. Name is in the text beside it. */}
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={logo} alt="" width={20} height={20} className="size-5" />
                        </span>
                      ) : null}
                      <span className="min-w-0">
                        <span className="block text-small font-medium">{tool.name}</span>
                        <span className="block text-label text-muted-foreground">{tool.use}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
