import { ArrowDown, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/site.config";

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="py-section">
      <p className="font-mono text-label uppercase text-muted-foreground">
        {siteConfig.title} · {siteConfig.location}
      </p>

      <h1 id="hero-heading" className="mt-4 text-display text-foreground">
        {siteConfig.name}
      </h1>

      <p className="mt-6 max-w-2xl text-h3 font-normal text-muted-foreground">
        I design and build automation that takes repetitive, error-prone work off finance and
        operations teams, mainly with UiPath, Microsoft Power Platform and Python.
      </p>

      <div className="mt-10 flex flex-wrap gap-3">
        <Button asChild size="lg">
          <a href={`mailto:${siteConfig.contact.email}`}>
            <Mail aria-hidden="true" />
            Get in touch
          </a>
        </Button>
        {siteConfig.links.cv ? (
          <Button asChild size="lg" variant="outline">
            <a href={siteConfig.links.cv} download>
              Download CV
            </a>
          </Button>
        ) : (
          <Button asChild size="lg" variant="outline">
            <a href="#experience">
              <ArrowDown aria-hidden="true" />
              See my experience
            </a>
          </Button>
        )}
      </div>
    </section>
  );
}
