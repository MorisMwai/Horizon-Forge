import { siteConfig } from "@/site.config";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-content space-y-2 px-gutter py-10">
        <p className="text-small text-muted-foreground">
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
        <p className="max-w-prose text-label text-muted-foreground">{siteConfig.trademarkNotice}</p>
      </div>
    </footer>
  );
}
