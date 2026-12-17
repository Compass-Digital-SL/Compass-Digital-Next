import type { Metadata } from "next";
import {
  Container,
  Section,
  Heading,
  Text,
  ButtonLink,
} from "@/components/ui";
import s from "./page.module.css";

/**
 * About page (154.4). Static Server Component built word for word from the
 * approved copy in docs/content/pages/about.md. Tokens and base components
 * only; no motion, no Client Component.
 *
 * No team section yet (Harsha, 2026-12-16): real names are held in facts.md
 * but not published until photos are ready and approved.
 */
export const metadata: Metadata = {
  title: "About Compass Digital — Your Digital Partner",
  description:
    "A software and digital services firm built on clear work, fair pricing and reliable support. Meet the team behind Compass Digital.",
  alternates: { canonical: "/about/" },
};

const WHATSAPP = "https://wa.me/94763651998";

const beliefs = [
  {
    title: "Plain talk.",
    body: "We explain things in words you can use, not developer-speak.",
  },
  {
    title: "Fair pricing.",
    body: "You get a fixed quote before any work starts. No surprises.",
  },
  {
    title: "It's yours.",
    body: "The code, content and domain stay 100% yours. No lock-in.",
  },
  {
    title: "We pick up the phone.",
    body: "You talk to the people doing the work, not a middleman.",
  },
] as const;

export default function About() {
  return (
    <>
      {/* Hero */}
      <Section aria-labelledby="hero-title">
        <Container>
          <div className={s.hero}>
            <Heading level={1} id="hero-title">
              A digital partner you can actually reach.
            </Heading>
            <Text variant="lead" muted className={s.heroSub}>
              Compass Digital is a software and digital services firm. We build
              websites, stores, POS systems, apps and software, and we&rsquo;re
              still here after launch.
            </Text>
          </div>
        </Container>
      </Section>

      {/* What we believe */}
      <Section surface="tile" aria-labelledby="believe-title">
        <Container>
          <div className={s.sectionHead}>
            <Heading level={2} id="believe-title">
              What we believe
            </Heading>
          </div>
          <ul className={s.beliefs}>
            {beliefs.map((belief) => (
              <li key={belief.title} className={s.belief}>
                <Text className={s.beliefTitle}>{belief.title}</Text>
                <Text muted>{belief.body}</Text>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* How we work */}
      <Section aria-labelledby="work-title">
        <Container>
          <div className={s.work}>
            <Heading level={2} id="work-title">
              How we work
            </Heading>
            <Text variant="lead" className={s.workBody}>
              We work with clients worldwide, remotely, from our base in
              Colombo, Sri Lanka. One team handles all six services, so
              there&rsquo;s one number to call.
            </Text>
            <div className={s.workCta}>
              <ButtonLink href="/process/" variant="secondary">
                See how we work
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>

      {/* Close — one clear next step */}
      <Section surface="tile" aria-labelledby="talk-title">
        <Container>
          <div className={s.close}>
            <Heading level={2} id="talk-title">
              Let&rsquo;s talk.
            </Heading>
            <Text variant="lead" muted className={s.closeBody}>
              Book a free 30-minute call. Tell us about your business and
              we&rsquo;ll tell you honestly how we can help.
            </Text>
            <div className={s.actions}>
              <ButtonLink href="/get-a-quote/" dot>
                Get a free quote
              </ButtonLink>
              <ButtonLink
                href={WHATSAPP}
                variant="secondary"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Talk to us on WhatsApp (opens in a new tab)"
              >
                Talk to us on WhatsApp
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
