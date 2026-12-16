import type { Metadata } from "next";
import "./styleguide.css";
import {
  Button,
  ButtonLink,
  Link,
  Card,
  Field,
  Input,
  Textarea,
  Select,
  Checkbox,
  Heading,
  Text,
} from "@/components/ui";

// Internal reference page: never indexed, kept out of the sitemap (DESIGN.md /
// 152.6). It renders every token in src/styles/tokens.css and each type style.
export const metadata: Metadata = {
  title: "Style guide — Compass Digital",
  robots: { index: false, follow: false },
};

type Swatch = { name: string; varName: string; value: string; note?: string };

const lightColours: Swatch[] = [
  { name: "Background", varName: "--bg", value: "#FFFFFF" },
  { name: "Ink", varName: "--ink", value: "#000000", note: "21:1 on white" },
  { name: "Secondary", varName: "--ink-2", value: "#6E6E73", note: "5.1:1" },
  { name: "Tile", varName: "--tile", value: "#F5F5F7" },
  { name: "Tile hover", varName: "--tile-2", value: "#E8E8ED" },
  { name: "Rule", varName: "--rule", value: "#D2D2D7" },
  { name: "Focus", varName: "--focus", value: "#0A0A0A" },
];

const stageColours: Swatch[] = [
  { name: "Stage", varName: "--stage", value: "#000000" },
  { name: "Stage tile", varName: "--stage-tile", value: "#161617" },
  { name: "Stage ink", varName: "--stage-ink", value: "#F5F5F7", note: "~19:1" },
  { name: "Stage secondary", varName: "--stage-ink-2", value: "#A1A1A6", note: "7.9:1" },
  { name: "Stage rule", varName: "--stage-rule", value: "#3A3A3C" },
];

const typeScale: { label: string; fs: string; lh: string; ls: string }[] = [
  { label: "Hero", fs: "--fs-hero", lh: "--lh-hero", ls: "--ls-hero" },
  { label: "H2", fs: "--fs-h2", lh: "--lh-h2", ls: "--ls-h2" },
  { label: "H3", fs: "--fs-h3", lh: "--lh-h3", ls: "--ls-h3" },
  { label: "H4", fs: "--fs-h4", lh: "--lh-h4", ls: "--ls-h4" },
  { label: "Lead", fs: "--fs-lead", lh: "--lh-lead", ls: "--ls-lead" },
  { label: "Body", fs: "--fs-body", lh: "--lh-body", ls: "--ls-heading" },
  { label: "Small", fs: "--fs-small", lh: "--lh-small", ls: "--ls-heading" },
  { label: "Tiny", fs: "--fs-tiny", lh: "--lh-body", ls: "--ls-heading" },
];

const spacing = [
  ["--s1", "4px"],
  ["--s2", "8px"],
  ["--s3", "12px"],
  ["--s4", "16px"],
  ["--s5", "24px"],
  ["--s6", "32px"],
  ["--s7", "48px"],
  ["--s8", "64px"],
  ["--s9", "96px"],
  ["--s10", "128px"],
];

const radii = [
  ["--r-tile", "clamp(20–30px)"],
  ["--r-sm", "14px"],
  ["--pill", "999px"],
];

const motion = [
  ["--ease", "cubic-bezier(.16,1,.3,1)", "house easing"],
  ["--ease-overshoot", "cubic-bezier(.34,1.45,.64,1)", "cute overshoot"],
  ["--arc-auto", "7000ms", "quotes auto-turn"],
];

// Remaining tokens (layout, components, decorative greys, shadow) so the page
// covers every token in tokens.css, not only the colour/type/space/radius ones.
const moreTokens: [string, string][] = [
  ["--section", "clamp(80–160px) vertical rhythm"],
  ["--section-tight", "section ×0.6"],
  ["--gutter", "clamp(20–48px) page padding"],
  ["--max", "1280px content width"],
  ["--narrow", "820px prose width"],
  ["--grid-gap", "clamp(12–20px) tile wall gap"],
  ["--nav-h", "68px sticky header"],
  ["--btn", "48px button min-height"],
  ["--btn--sm", "44px small button"],
  ["--tile--dark", "dark tile = --stage-tile"],
  ["--shadow-phone", "phone mockup shadow (only shadow used)"],
  ["--grey-tick", "#86868B compass ticks"],
  ["--grey-inner", "#1D1D1F compass inner ring"],
  ["--grey-laptop", "#48484A laptop base"],
];

function ColourCards({ items, onStage }: { items: Swatch[]; onStage?: boolean }) {
  return (
    <div className="sg__grid">
      {items.map((c) => (
        <div
          key={c.varName}
          className="sg__swatch"
          style={onStage ? { borderColor: "var(--stage-rule)" } : undefined}
        >
          <div
            className="sg__chip"
            style={{ background: c.value }}
            aria-hidden="true"
          />
          <div className="sg__meta">
            <b>{c.name}</b>
            <br />
            <code>{c.varName}</code> · {c.value}
            {c.note ? ` · ${c.note}` : ""}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function StyleguidePage() {
  return (
    <main className="sg">
      <h1 className="sg__title">Compass Digital — style guide</h1>
      <p className="sg__intro">
        Every design token from <code>src/styles/tokens.css</code> and each
        typographic style, from DESIGN.md. Colour values shown are the
        light-stage (default) values; the site also follows the visitor&rsquo;s
        OS dark theme, which flips them. Internal reference only.
      </p>

      <section className="sg__section" aria-labelledby="sg-colours">
        <h2 id="sg-colours">Colours — light stage</h2>
        <ColourCards items={lightColours} />
      </section>

      <section className="sg__section" aria-labelledby="sg-stage">
        <h2 id="sg-stage">Colours — black stage</h2>
        <div className="sg__stage">
          <ColourCards items={stageColours} onStage />
        </div>
      </section>

      <section className="sg__section" aria-labelledby="sg-accent">
        <h2 id="sg-accent">Accent</h2>
        <p className="sg__intro">
          <code>--accent</code> #FF0000 — needle, dots, countdown ring, caret and
          selection only. Never text, never large fills.
        </p>
        <div className="sg__grid">
          <div className="sg__swatch">
            <div
              className="sg__chip"
              style={{ background: "var(--accent)" }}
              aria-hidden="true"
            />
            <div className="sg__meta">
              <b>Accent</b>
              <br />
              <code>--accent</code> · #FF0000
            </div>
          </div>
        </div>
      </section>

      <section className="sg__section" aria-labelledby="sg-focus">
        <h2 id="sg-focus">Focus ring</h2>
        <p className="sg__intro">
          Tab to the control to see <code>--focus</code>. Every interactive
          element shows this ring.
        </p>
        <button type="button" className="sg__focus" style={{ marginTop: "var(--s4)" }}>
          Focusable example
        </button>
      </section>

      <section className="sg__section" aria-labelledby="sg-type">
        <h2 id="sg-type">Typography — General Sans</h2>
        {typeScale.map((t) => (
          <p
            key={t.label}
            className="sg__specimen"
            style={{
              fontSize: `var(${t.fs})`,
              lineHeight: `var(${t.lh})`,
              letterSpacing: `var(${t.ls})`,
              fontWeight: t.label === "Body" || t.label === "Small" || t.label === "Tiny" ? 400 : 500,
              marginTop: "var(--s5)",
            }}
          >
            {t.label} · Find your way forward{" "}
            <span style={{ color: "var(--ink-2)", fontSize: "var(--fs-small)", fontWeight: 400 }}>
              ({t.fs})
            </span>
          </p>
        ))}
      </section>

      <section className="sg__section" aria-labelledby="sg-space">
        <h2 id="sg-space">Spacing — 8px base</h2>
        {spacing.map(([name, val]) => (
          <div key={name} className="sg__row">
            <span className="sg__label">
              <code>{name}</code> · {val}
            </span>
            <span
              className="sg__bar"
              style={{ width: `var(${name})` }}
              aria-hidden="true"
            />
          </div>
        ))}
      </section>

      <section className="sg__section" aria-labelledby="sg-radius">
        <h2 id="sg-radius">Radii</h2>
        <div className="sg__grid">
          {radii.map(([name, val]) => (
            <div key={name} className="sg__swatch" style={{ border: 0 }}>
              <div
                className="sg__radius"
                style={{ borderRadius: `var(${name})` }}
                aria-hidden="true"
              />
              <div className="sg__meta">
                <code>{name}</code> · {val}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="sg__section" aria-labelledby="sg-motion">
        <h2 id="sg-motion">Motion</h2>
        {motion.map(([name, val, note]) => (
          <div key={name} className="sg__row">
            <span className="sg__label">
              <code>{name}</code>
            </span>
            <span className="sg__meta" style={{ padding: 0 }}>
              {val} — {note}
            </span>
          </div>
        ))}
        <p className="sg__intro">
          All motion is gated on <code>prefers-reduced-motion</code> and never
          shifts layout.
        </p>
      </section>

      <section className="sg__section" aria-labelledby="sg-more">
        <h2 id="sg-more">Layout, component &amp; other tokens</h2>
        {moreTokens.map(([name, val]) => (
          <div key={name} className="sg__row">
            <span className="sg__label">
              <code>{name}</code>
            </span>
            <span className="sg__meta" style={{ padding: 0 }}>
              {val}
            </span>
          </div>
        ))}
      </section>

      <section className="sg__section" aria-labelledby="sg-components">
        <h2 id="sg-components">Base components</h2>
        <p className="sg__intro">
          The React set in <code>src/components/ui</code> (152.7). Every
          interactive element has a visible focus ring, a 44&nbsp;px+ target and
          full keyboard operation.
        </p>

        <h3 className="sg__subhead">Buttons</h3>
        <div className="sg__cluster">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="text">Text</Button>
          <Button variant="primary" dot>
            With dot
          </Button>
          <Button variant="primary" size="sm">
            Small
          </Button>
          <Button variant="primary" disabled>
            Disabled
          </Button>
          <ButtonLink href="/styleguide" variant="secondary">
            Button link
          </ButtonLink>
        </div>
        <div className="sg__cluster sg__onstage">
          <Button variant="primary" onStage>
            Primary on stage
          </Button>
          <Button variant="secondary" onStage>
            Secondary on stage
          </Button>
          <Button variant="text" onStage>
            Text on stage
          </Button>
        </div>

        <h3 className="sg__subhead">Links</h3>
        <div className="sg__cluster">
          <Link href="/styleguide">Inline text link</Link>
          <Link href="/styleguide" more>
            Read more
          </Link>
        </div>

        <h3 className="sg__subhead">Headings &amp; text</h3>
        <Heading level={3} size="h4">
          A heading component
        </Heading>
        <Text variant="lead">Lead paragraph for section intros.</Text>
        <Text>Body copy for the main reading size.</Text>
        <Text variant="small" muted>
          Small, muted supporting text.
        </Text>

        <h3 className="sg__subhead">Cards</h3>
        <div className="sg__cluster">
          <Card>
            <Text>Light tile card.</Text>
          </Card>
          <Card dark>
            <Text>Dark stage card.</Text>
          </Card>
        </div>

        <h3 className="sg__subhead">Form primitives</h3>
        <form className="sg__form" aria-label="Form primitives demo">
          <Field id="sg-name" label="Your name" required hint="As it should appear to us.">
            {(p) => <Input placeholder="Jane Perera" autoComplete="name" {...p} />}
          </Field>
          <Field
            id="sg-phone"
            label="Phone or WhatsApp"
            error="Enter a number we can reach you on."
          >
            {(p) => <Input inputMode="tel" placeholder="+94 ..." {...p} />}
          </Field>
          <Field id="sg-need" label="What do you need?">
            {(p) => (
              <Select {...p} defaultValue="">
                <option value="" disabled>
                  Choose one
                </option>
                <option value="website">A new website</option>
                <option value="seo">Help being found on Google</option>
                <option value="other">Something else</option>
              </Select>
            )}
          </Field>
          <Field id="sg-message" label="Tell us more">
            {(p) => <Textarea placeholder="A sentence or two is plenty." {...p} />}
          </Field>
          <Checkbox id="sg-consent" label="You may contact me about my enquiry." />
        </form>
      </section>
    </main>
  );
}
