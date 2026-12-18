"use client";

import { useEffect } from "react";
import { Container, Section, Heading, Text, Button, ButtonLink } from "@/components/ui";

/**
 * Route error boundary in our design (DESIGN.md). Client Component by Next's
 * contract. Offers a retry and a way back home.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Surface to the browser console for debugging; no PII logged.
    console.error(error);
  }, [error]);

  return (
    <Section>
      <Container narrow>
        <Text variant="small" muted>
          Something went wrong
        </Text>
        <Heading level={1}>This page hit a snag</Heading>
        <Text variant="lead" muted>
          Sorry about that. You can try again, or head back to the home page.
        </Text>
        <p style={{ display: "flex", gap: "var(--s3)", marginBlockStart: "var(--s6)", flexWrap: "wrap" }}>
          <Button onClick={() => reset()}>Try again</Button>
          <ButtonLink href="/" variant="secondary">
            Back to home
          </ButtonLink>
        </p>
      </Container>
    </Section>
  );
}
