import type { Metadata } from "next";
import { Container, Section, Heading, Text, ButtonLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page not found — Compass Digital",
  robots: { index: false, follow: true },
};

/** 404 page in our design (DESIGN.md), with a clear way back home. */
export default function NotFound() {
  return (
    <Section>
      <Container narrow>
        <Text variant="small" muted>
          Error 404
        </Text>
        <Heading level={1}>We can&rsquo;t find that page</Heading>
        <Text variant="lead" muted>
          The page may have moved or the link may be out of date. Let&rsquo;s get
          you back on track.
        </Text>
        <p style={{ marginBlockStart: "var(--s6)" }}>
          <ButtonLink href="/">Back to home</ButtonLink>
        </p>
      </Container>
    </Section>
  );
}
