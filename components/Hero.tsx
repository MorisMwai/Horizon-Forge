import { ArrowDown, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/site.config";
import { HeroSample } from "@/components/HeroSample";

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="flex flex-col justify-center min-h-[calc(100svh-4rem)] py-section"
    >
      <p className="font-mono text-label uppercase text-muted-foreground">
        {siteConfig.title} · {siteConfig.location}
      </p>

      <h1 id="hero-heading" className="mt-4 text-display text-foreground">
        {siteConfig.name}
      </h1>

      <p className="mt-6 max-w-2xl text-h3 font-normal text-muted-foreground">
        Bots are the easy part. I design the automation systems around them, so the work
        keeps running when the process changes.
      </p>

      {/* On phones the buttons come first so "Get in touch" stays on the first screen. */}
      <div className="w-full max-md:order-last">
        <HeroSample />
      </div>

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
