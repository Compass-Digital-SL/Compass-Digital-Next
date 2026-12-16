import { Container, Section, Heading, Text } from "@/components/ui";

/**
 * Home placeholder. The real home page is built in 154.4 (and its immersive
 * compass moment in 154.5); for now it carries the one H1 inside the shell.
 */
export default function Home() {
  return (
    <Section>
      <Container narrow>
        <Heading level={1}>Compass Digital</Heading>
        <Text variant="lead" muted>
          Fast, modern websites and software for growing businesses.
        </Text>
      </Container>
    </Section>
  );
}
