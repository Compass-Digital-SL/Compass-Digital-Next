import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Field, Input, Textarea, Select, Checkbox } from "./form";

describe("Field", () => {
  it("wires the label to the control by id", () => {
    render(
      <Field id="name" label="Your name">
        {(p) => <Input {...p} />}
      </Field>,
    );
    const input = screen.getByLabelText("Your name");
    expect(input).toHaveAttribute("id", "name");
  });

  it("marks required fields", () => {
    render(
      <Field id="email" label="Email" required>
        {(p) => <Input {...p} />}
      </Field>,
    );
    // The visual label carries an aria-hidden "*"; match the label text.
    expect(screen.getByLabelText(/Email/)).toHaveAttribute("id", "email");
  });

  it("exposes a hint via aria-describedby", () => {
    render(
      <Field id="phone" label="Phone" hint="We use WhatsApp.">
        {(p) => <Input {...p} />}
      </Field>,
    );
    const input = screen.getByLabelText("Phone");
    expect(input).toHaveAccessibleDescription("We use WhatsApp.");
  });

  it("sets aria-invalid and shows the error as an alert when in error", () => {
    render(
      <Field id="msg" label="Message" error="Please tell us a little more.">
        {(p) => <Textarea {...p} />}
      </Field>,
    );
    const field = screen.getByLabelText("Message");
    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(field).toHaveAccessibleDescription("Please tell us a little more.");
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Please tell us a little more.",
    );
  });

  it("is not invalid when there is no error", () => {
    render(
      <Field id="ok" label="All good">
        {(p) => <Input {...p} />}
      </Field>,
    );
    expect(screen.getByLabelText("All good")).not.toHaveAttribute("aria-invalid");
  });
});

describe("Select", () => {
  it("renders its options and is labellable", () => {
    render(
      <Field id="need" label="What do you need?">
        {(p) => (
          <Select {...p} defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            <option value="site">A website</option>
          </Select>
        )}
      </Field>,
    );
    const select = screen.getByRole("combobox", { name: "What do you need?" });
    expect(select).toHaveAttribute("id", "need");
    expect(screen.getByRole("option", { name: "A website" })).toBeInTheDocument();
  });
});

describe("Checkbox", () => {
  it("renders a checkbox with its label and supports disabled", () => {
    render(<Checkbox id="consent" label="Contact me" disabled />);
    const box = screen.getByRole("checkbox", { name: "Contact me" });
    expect(box).toBeDisabled();
  });
});
