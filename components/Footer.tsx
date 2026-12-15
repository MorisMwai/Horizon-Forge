import { siteConfig } from "@/site.config";

const linkClass = "text-muted-foreground transition-colors duration-fast hover:text-foreground";

export default function Footer() {
  const { linkedin, github } = siteConfig.links;

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-content flex-col gap-4 px-gutter py-8 text-small sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted-foreground">
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {linkedin ? (
            <li>
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ) : null}
          {github ? (
            <li>
              <a href={github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ) : null}
          <li>
            {/* "#top" scrolls to the top of any page, even one without an element with that id. */}
            <a href="#top" className={linkClass}>
              Back to top
            </a>
          </li>
        </ul>
      </div>
      {/* The notice is kept, but folded: one line instead of a dense paragraph. */}
      <details className="mx-auto max-w-content px-gutter pb-8 text-label text-muted-foreground">
        <summary className="w-fit cursor-pointer select-none rounded-sm transition-colors duration-fast hover:text-foreground">
          Trademark notice
        </summary>
        <p className="mt-2 max-w-prose">{siteConfig.trademarkNotice}</p>
      </details>
    </footer>
  );
}
