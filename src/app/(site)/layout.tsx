import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionProbe } from "@/components/layout/MotionProbe";
import { Analytics } from "@/components/analytics/Analytics";
import { JsonLd } from "@/components/JsonLd";
import { organizationLd, websiteLd } from "@/lib/seo/jsonld";

/**
 * Public site chrome. Everything under this route group (the marketing pages)
 * gets the header, main landmark and footer. The content editor at /keystatic
 * sits OUTSIDE this group, under the bare root layout, so it carries none of
 * this chrome. Route groups do not change URLs.
 */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <JsonLd data={[organizationLd(), websiteLd()]} />
      <MotionProbe />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {children}
      </main>
      <Footer />
      <Analytics />
    </>
  );
}
