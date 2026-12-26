import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";
import type { ReactNode } from "react";

import { share } from "@/lib/share";
import { site } from "@/lib/site";

import "./globals.css";

// next/font downloads both families at build time and serves them from this site: no request to Google at runtime.
const fredoka = Fredoka({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-fredoka", display: "swap" });
const nunito = Nunito({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-nunito", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Mintcab Games", template: "%s · Mintcab Games" },
  description: "Mintcab Games makes cozy, carefully made puzzle games. Our first game, Honkaroo, is coming soon to Android.",
  ...share("studio", {
    title: "Mintcab Games",
    description: "Mintcab Games makes cozy, carefully made puzzle games. Our first game, Honkaroo, is coming soon to Android.",
    path: site.routes.home,
  }),
};

export const viewport: Viewport = {
  themeColor: "#FFF4E0",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks that scripts run, so the Play button only shows where it can work. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
