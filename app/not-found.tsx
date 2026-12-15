import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="bg-background">
        <section className="mx-auto max-w-content px-gutter py-section min-h-[calc(100svh-4rem)]">
          <p className="font-mono text-label uppercase text-muted-foreground">404</p>
          <h1 className="mt-4 text-h1 font-semibold tracking-tight">Page not found.</h1>
          <p className="mt-4 max-w-prose text-body text-muted-foreground">
            The link may be old, or the page may have moved. Everything on this site starts from the home page.
          </p>
          {/* A full page load, like the other links between pages, so view transitions run. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/"
            className="mt-8 inline-flex h-11 w-fit items-center gap-2 rounded-md bg-primary px-5 text-small font-medium text-primary-foreground transition-colors duration-fast hover:bg-primary/90"
          >
            <ArrowLeft aria-hidden className="size-4" />
            Back to the home page
          </a>
        </section>
      </main>
      <Footer />
    </>
  );
}
