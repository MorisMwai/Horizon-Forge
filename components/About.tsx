import { siteConfig } from "@/site.config";

export default function About() {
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
            Python, running on Microsoft Azure and AWS. The part I care about most is the design
            before the build: what should be a bot and what should be an API call, where a person
            stays in the loop, and how the whole thing is monitored once it is live.
          </p>
          <p>
            I use AI coding assistants for drafting and scaffolding. I own the design decisions,
            review and testing.
          </p>
        </div>
      </div>

      <div className="mt-16 grid gap-stack md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
        <h3 id="tools-heading" className="font-mono text-label uppercase text-muted-foreground">
          Tools I work with
        </h3>
        <ul aria-labelledby="tools-heading" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {siteConfig.tools.map((tool) => (
            <li
              key={tool}
              className="flex min-h-14 items-center rounded-lg border border-border bg-card px-4 py-3 text-small font-medium text-card-foreground"
            >
              {tool}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
