import type { Metadata } from "next";
import { Container, Section, Heading, Text, ButtonLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

/**
 * 404 for notFound() thrown inside the public site (e.g. an unknown insight or
 * work slug). The (site) layout already provides the header, footer, skip link
 * and <main> landmark, so this renders only the page content — unlike the root
 * app/not-found.tsx, which sits under the bare root layout and draws its own
 * chrome for globally unmatched URLs.
 */
export default function SiteNotFound() {
  return (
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
            The page may have moved or the link may be out of date. Let&rsquo;s
            get you back on track.
          </Text>
          <p style={{ marginBlockStart: "var(--s2)" }}>
            <ButtonLink href="/">Back to home</ButtonLink>
          </p>
        </div>
      </Container>
    </Section>
  );
}
