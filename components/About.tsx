import { toolGroups, toolLogo } from "@/data/tools";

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
        <div aria-labelledby="tools-heading" role="group" className="grid gap-8 sm:grid-cols-2">
          {toolGroups.map((group) => (
            <div key={group.name}>
              <h4 className="text-small font-semibold text-foreground">{group.name}</h4>
              <ul className="mt-3 space-y-2">
                {group.tools.map((tool) => {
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
