import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import {
  Button,
  ButtonLink,
  Link,
  Card,
  Container,
  Section,
  Heading,
  Text,
} from "./index";

describe("Button", () => {
  it("renders a button with its accessible name and defaults to type=button", () => {
    render(<Button>Talk to us</Button>);
    const btn = screen.getByRole("button", { name: "Talk to us" });
    expect(btn).toHaveAttribute("type", "button");
  });

  it("honours the disabled state", () => {
    render(<Button disabled>Send</Button>);
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled();
  });

  it("passes through type=submit", () => {
    render(<Button type="submit">Submit</Button>);
    expect(screen.getByRole("button", { name: "Submit" })).toHaveAttribute(
      "type",
      "submit",
    );
  });
});

describe("ButtonLink", () => {
  it("renders an internal link as an anchor with its href", () => {
    render(<ButtonLink href="/contact">Book a call</ButtonLink>);
    const link = screen.getByRole("link", { name: "Book a call" });
    expect(link).toHaveAttribute("href", "/contact");
  });

  it("renders an external href as a plain anchor", () => {
    render(<ButtonLink href="https://wa.me/123">WhatsApp</ButtonLink>);
    expect(screen.getByRole("link", { name: "WhatsApp" })).toHaveAttribute(
      "href",
      "https://wa.me/123",
    );
  });
});

describe("Link", () => {
  it("is always a link, never a button", () => {
    render(
      <Link href="/work" more>
        See our work
      </Link>,
    );
    expect(screen.getByRole("link", { name: "See our work" })).toHaveAttribute(
      "href",
      "/work",
    );
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("Heading", () => {
  it("renders the semantic level requested", () => {
    render(<Heading level={2}>Our services</Heading>);
    const h = screen.getByRole("heading", { level: 2, name: "Our services" });
    expect(h.tagName).toBe("H2");
  });

  it("can carry a visual size that differs from the level", () => {
    render(
      <Heading level={1} size="h2">
        Big but not hero
      </Heading>,
    );
    expect(
      screen.getByRole("heading", { level: 1, name: "Big but not hero" }),
    ).toBeInTheDocument();
  });
});

describe("Text", () => {
  it("renders its content in a paragraph by default", () => {
    render(<Text>Plain words.</Text>);
    expect(screen.getByText("Plain words.").tagName).toBe("P");
  });

  it("can render as another element", () => {
    render(<Text as="span">Inline.</Text>);
    expect(screen.getByText("Inline.").tagName).toBe("SPAN");
  });
});

describe("Card", () => {
  it("renders its children", () => {
    render(
      <Card>
        <p>Inside the card</p>
      </Card>,
    );
    expect(screen.getByText("Inside the card")).toBeInTheDocument();
  });
});

describe("Container & Section", () => {
  it("Container renders a region of children", () => {
    render(
      <Container>
        <p>Contained</p>
      </Container>,
    );
    expect(screen.getByText("Contained")).toBeInTheDocument();
  });

  it("Section is a <section> landmark", () => {
    render(
      <Section aria-labelledby="h">
        <h2 id="h">Band</h2>
      </Section>,
    );
    expect(
      screen.getByRole("region", { name: "Band" }).tagName,
    ).toBe("SECTION");
  });
});
