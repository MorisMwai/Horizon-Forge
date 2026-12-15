import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./provider";
import { ScrollReveal } from "@/components/ScrollReveal";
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

export const metadata: Metadata = {
  title: "Moris Mwai Wachira | Senior Process Automation Engineer & RPA Developer",
  description:
    "Portfolio of Moris Mwai Wachira, a Senior Process Automation Engineer and RPA Developer specializing in UiPath, Power Automate, and enterprise automation solutions.",
  openGraph: {
    title: "Moris Mwai Wachira | Senior Process Automation Engineer & RPA Developer",
    description:
      "Portfolio of Moris Mwai Wachira, a Senior Process Automation Engineer and RPA Developer specializing in UiPath, Power Automate, and enterprise automation solutions.",
    url: "https://moriscode.vercel.app/",
    siteName: "Moris Mwai Wachira",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Moris Mwai Wachira | Senior Process Automation Engineer & RPA Developer",
    description:
      "Portfolio of Moris Mwai Wachira, a Senior Process Automation Engineer and RPA Developer specializing in UiPath, Power Automate, and enterprise automation solutions.",
  },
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
