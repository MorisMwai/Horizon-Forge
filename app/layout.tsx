import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./provider";
import { ScrollReveal } from "@/components/ScrollReveal";
import { siteConfig } from "@/site.config";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from '@vercel/analytics/react';

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const description =
  "Senior Process Automation Engineer in Nairobi. I design automation systems with UiPath, Microsoft Power Platform and Python that keep running when the process changes.";
const title = `${siteConfig.name} | ${siteConfig.title}`;

export const metadata: Metadata = {
  // Every absolute URL (canonical, Open Graph, sitemap) comes from NEXT_PUBLIC_SITE_URL via site.config.
  metadataBase: new URL(siteConfig.url),
  title: { default: title, template: `%s | ${siteConfig.name}` },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: siteConfig.name,
    type: "website",
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${plexSans.variable} ${plexMono.variable}`}>
      <head>
        {/* Marks that JavaScript runs, before first paint, so enhanced layouts never shift. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="font-sans antialiased">
        <ScrollReveal />

        {/* Follows the system setting until the visitor picks a theme.
            next-themes sets the class before first paint, so there is no flash. */}
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
        </ThemeProvider>

        <SpeedInsights />
        <Analytics 
          mode={'production'}
          debug={false} 
        />
      </body>
    </html>
  );
}
