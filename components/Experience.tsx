import { education, experience } from "@/data";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="border-t border-border py-section">
      <div className="grid gap-stack md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
        <div className="md:sticky md:top-24 md:self-start">
          <h2 id="experience-heading" className="text-h2 font-semibold tracking-tight">
            Experience
          </h2>
        </div>

        <div>
          <ol className="space-y-12">
            {experience.map((job) => (
              <li key={job.org} className="relative border-l border-border pl-6">
                <span aria-hidden className="absolute -left-[5px] top-2 size-[9px] rounded-full bg-primary" />
                <p className="font-mono text-label uppercase text-muted-foreground">
                  {job.period} · {job.type}
                </p>
                <h3 className="mt-2 text-h3 font-semibold">{job.role}</h3>
                <p className="mt-1 text-body font-medium text-foreground">
                  {job.org}
                  {job.client ? <span className="text-muted-foreground">, for {job.client}</span> : null}
                </p>
                <p className="mt-3 text-body text-muted-foreground">{job.summary}</p>

                {job.progression ? (
                  <ol aria-label={`Roles at ${job.org}`} className="mt-5 space-y-2 rounded-lg border border-border bg-card p-4">
                    {job.progression.map((r) => (
                      <li key={r.title} className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                        <span className="text-small font-medium text-card-foreground">
                          {r.title}
                          {r.org ? <span className="font-normal text-muted-foreground">, {r.org}</span> : null}
                        </span>
                        <span className="shrink-0 font-mono text-label text-muted-foreground">{r.period}</span>
                      </li>
                    ))}
                  </ol>
                ) : null}
              </li>
            ))}
          </ol>

          <h3 className="mt-16 font-mono text-label uppercase text-muted-foreground">Education</h3>
          <ul className="mt-4 space-y-2">
            {education.map((e) => (
              <li key={e.school} className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                <span className="text-body">
                  <span className="font-medium">{e.degree}</span>
                  <span className="text-muted-foreground">, {e.school}</span>
                </span>
                <span className="shrink-0 font-mono text-label text-muted-foreground">{e.period}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
