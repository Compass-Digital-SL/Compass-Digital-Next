import type { Metadata } from "next";
import { Container, Section, Heading, Text, ButtonLink } from "@/components/ui";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

/**
 * Global 404 page in our design (DESIGN.md), with a clear way back home.
 *
 * This lives at the app root (not in the (site) route group) so it catches every
 * unmatched URL. The root layout is bare, so this page renders the site chrome
 * (header/footer, skip link, main landmark) itself to stay on-brand.
 */
export default function NotFound() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <Section>
          <Container narrow>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "var(--s4)",
              }}
            >
              <Text variant="small" muted>
                Error 404
              </Text>
              <Heading level={1}>We can&rsquo;t find that page</Heading>
              <Text variant="lead" muted>
                The page may have moved or the link may be out of date.
                Let&rsquo;s get you back on track.
              </Text>
              <p style={{ marginBlockStart: "var(--s2)" }}>
                <ButtonLink href="/">Back to home</ButtonLink>
              </p>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
