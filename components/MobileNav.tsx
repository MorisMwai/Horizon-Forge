"use client";

import { useRef, useState } from "react";
import { ArrowRight, Mail } from "lucide-react";

import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { siteConfig } from "@/site.config";

type NavItem = { name: string; link: string };

/** Two-line menu icon. The lines turn into an X while the menu is open (transform only). */
function MenuIcon({ open }: { open: boolean }) {
  const line = "absolute left-0 h-0.5 w-5 rounded-full bg-current transition-transform duration-base ease-out";
  return (
    <span aria-hidden className="relative block h-3 w-5">
      <span className={`${line} top-0 ${open ? "translate-y-[5px] rotate-45" : ""}`} />
      <span className={`${line} bottom-0 ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
    </span>
  );
}

const iconButton =
  "press inline-flex size-10 items-center justify-center rounded-full text-foreground transition-colors duration-fast hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function MobileNav({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  // The dialog's scroll lock swallows an in-page jump, so a picked link is followed after it closes.
  const pending = useRef<string | null>(null);

  const follow = (href: string) => {
    const url = new URL(href, window.location.href);
    if (url.pathname !== window.location.pathname || !url.hash) {
      window.location.assign(url.href);
      return;
    }
    const target = document.getElementById(url.hash.slice(1));
    if (!target) return;
    history.pushState(null, "", url.hash);
    target.scrollIntoView();
    // Move the keyboard starting point to the section without showing a focus ring on it.
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className={`${iconButton} md:hidden`} aria-label="Open menu">
        <MenuIcon open={false} />
      </SheetTrigger>
      <SheetContent
        onCloseAutoFocus={(e) => {
          const href = pending.current;
          if (!href) return;
          pending.current = null;
          e.preventDefault();
          follow(href);
        }}
      >
        {/* Top bar mirrors the site header, so the close button sits where the menu button was. */}
        <div className="flex h-16 items-center justify-between border-b border-border px-gutter">
          <SheetTitle>{siteConfig.name}</SheetTitle>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <SheetClose className={iconButton} aria-label="Close menu">
              <MenuIcon open />
            </SheetClose>
          </div>
        </div>
        <SheetDescription>Jump to a section of the page</SheetDescription>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-gutter pt-4">
          <ul>
            {items.map((item, i) => (
              <li
                key={item.link}
                style={{ animationDelay: `${60 + i * 40}ms` }}
                className="border-b border-border motion-safe:animate-[rise-in_var(--duration-slow)_var(--ease-out)_both]"
              >
                <SheetClose asChild>
                  <a
                    href={item.link}
                    onClick={() => {
                      pending.current = item.link;
                    }}
                    className="group flex items-center gap-4 py-4 text-h2 font-semibold tracking-tight text-foreground transition-colors duration-fast hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                  >
                    <span aria-hidden className="w-6 font-mono text-label font-normal text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">{item.name}</span>
                    <ArrowRight
                      aria-hidden
                      className="size-5 text-muted-foreground transition-transform duration-fast group-hover:translate-x-0.5 group-hover:text-primary"
                    />
                  </a>
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-4 border-t border-border px-gutter py-6">
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="press flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-small font-medium text-primary-foreground transition-colors duration-fast hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Mail aria-hidden className="size-4" />
            Get in touch
          </a>
          <p className="flex justify-center gap-6 text-small">
            {siteConfig.links.linkedin ? (
              <a href={siteConfig.links.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors duration-fast hover:text-foreground">
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
            {siteConfig.links.github ? (
              <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors duration-fast hover:text-foreground">
                GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
