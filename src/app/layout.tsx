import type { Metadata } from "next";
import type { ReactNode } from "react";
import { generalSans } from "@/fonts/general-sans";
import "./globals.css";

export const metadata: Metadata = {
  // Makes relative metadata URLs (canonical, Open Graph) absolute. CI sets it
  // to the local server so Lighthouse sees a same-host canonical.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://compassdigital.space",
  ),
  title: "Compass Digital",
  description:
    "Compass Digital helps Sri Lankan businesses get online with fast, modern websites.",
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
    <html lang="en" className={`${generalSans.variable} h-full antialiased`}>
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}
