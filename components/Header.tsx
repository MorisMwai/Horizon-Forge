import Link from "next/link";

import { navItems } from "@/data";
import { LogoMark } from "@/components/brand/LogoMark";
import { siteConfig } from "@/site.config";
import { MobileNav } from "@/components/MobileNav";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <a
        href="#main"
        className="sr-only rounded-md bg-primary px-3 py-2 text-small text-primary-foreground focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-content items-center justify-between gap-4 px-gutter">
        <div className="flex items-center gap-3">
          <Link
            href="/#top"
            aria-label="Home"
            className="group -m-2 rounded-md p-2 text-foreground transition-colors duration-fast hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <LogoMark size={28} className="mark-anim" />
          </Link>
          {/* The name stays real text, next to the Home link rather than inside it. */}
          <span className="font-mono text-small font-medium tracking-tight text-foreground">{siteConfig.name}</span>
        </div>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.link}>
                <a
                  href={item.link}
                  className="rounded-md px-3 py-2 text-small text-muted-foreground transition-colors duration-fast hover:text-foreground"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <MobileNav items={navItems} />
        </div>
      </div>
    </header>
  );
}
