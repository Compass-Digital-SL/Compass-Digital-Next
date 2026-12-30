import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { generalSans } from "@/fonts/general-sans";
import {
  SITE_NAME,
  TITLE_TEMPLATE,
  DEFAULT_TITLE,
  DEFAULT_DESCRIPTION,
  ogImagePath,
} from "@/lib/seo/metadata";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  // Makes relative metadata URLs (canonical, Open Graph) absolute. CI sets it
  // to the local server so Lighthouse sees a same-host canonical.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://compassdigital.space",
  ),
  // Pages pass a bare title and this template adds the brand; a page with a
  // curated brand-in-title (pageMetadata brandInTitle) overrides it absolutely.
  title: { default: DEFAULT_TITLE, template: TITLE_TEMPLATE },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [{ url: ogImagePath(SITE_NAME), width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [{ url: ogImagePath(SITE_NAME), alt: SITE_NAME }],
  },
};

// The header now follows the colour theme, so the browser UI (address bar,
// status bar) tracks the page surface per the OS setting. The in-page switcher
// can override the theme beyond this; the browser chrome still follows the OS
// preference, an acceptable minor mismatch.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

/**
 * Bare root layout: just <html>/<body> and global styles. The public pages add
 * their header/footer via the (site) route group's layout; the content editor
 * at /keystatic inherits only this bare shell, so it carries no site chrome.
 */
export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${generalSans.variable} h-full antialiased`}
      // The pre-paint script sets data-theme / data-accent on <html> before
      // hydration, so its attributes intentionally differ from the SSR output.
      suppressHydrationWarning
    >
      <head>
        {/* Apply the stored theme + accent before first paint (no flash).
            See src/lib/theme.ts; CSP allows inline per docs/security.md. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}
