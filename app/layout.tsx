import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./provider";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from '@vercel/analytics/react';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Moris Mwai | Senior Process Automation Engineer & RPA Developer",
  description:
    "Portfolio of Moris Mwai, a Senior Process Automation Engineer and RPA Developer specializing in UiPath, Power Automate, and enterprise automation solutions.",
  openGraph: {
    title: "Moris Mwai | Senior Process Automation Engineer & RPA Developer",
    description:
      "Portfolio of Moris Mwai, a Senior Process Automation Engineer and RPA Developer specializing in UiPath, Power Automate, and enterprise automation solutions.",
    url: "https://moriscode.vercel.app/",
    siteName: "Moris Mwai Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Moris Mwai | Senior Process Automation Engineer & RPA Developer",
    description:
      "Portfolio of Moris Mwai, a Senior Process Automation Engineer and RPA Developer specializing in UiPath, Power Automate, and enterprise automation solutions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>

        {/* Dark stays the default until the header and theme toggle land.
            next-themes sets the class before first paint, so there is no flash. */}
        <ThemeProvider
            attribute="class"
            defaultTheme="dark"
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
