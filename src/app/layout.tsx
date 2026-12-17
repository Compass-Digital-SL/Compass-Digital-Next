import type { Metadata } from "next";
import type { ReactNode } from "react";
import { generalSans } from "@/fonts/general-sans";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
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

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${generalSans.variable} h-full antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
