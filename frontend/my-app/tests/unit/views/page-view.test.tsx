import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { PageModel } from "@/models/types";
import { PageView } from "@/views/page-view";
import { styles } from "@/views/styles";

const logo = { src: "/logo.svg", alt: "Logo", width: 100, height: 20 };

const page: PageModel = {
  heading: [{ kind: "text", text: "Heading" }],
  paragraphs: [
    [{ kind: "text", text: "First paragraph" }],
    [{ kind: "text", text: "Second paragraph" }],
  ],
  details: [
    [{ kind: "text", text: "First detail" }],
    [{ kind: "text", text: "Second detail" }],
  ],
  actions: [
    { label: "First action", href: "/first", variant: "primary", external: false },
    { label: "Second action", href: "/second", variant: "secondary", external: false },
  ],
};

describe("PageView", () => {
  it("renders the page layout", () => {
    const { container } = render(<PageView page={page} logo={logo} />);

    expect(container.firstElementChild?.className).toBe(styles.page);
    expect(screen.getByRole("main").className).toBe(styles.main);

    const image = screen.getByRole("img", { name: "Logo" });
    expect(image.getAttribute("src")).toBe("/logo.svg");
    expect(image.getAttribute("width")).toBe("100");
    expect(image.getAttribute("height")).toBe("20");
    expect(image.getAttribute("class")).toBe(styles.logo);
  });

  it("renders the heading, paragraphs and details", () => {
    const { container } = render(<PageView page={page} logo={logo} />);

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.textContent).toBe("Heading");
    expect(heading.className).toBe(styles.heading);
    expect(heading.parentElement?.className).toBe(styles.content);

    const paragraphs = Array.from(container.querySelectorAll("p"));
    expect(paragraphs.map((paragraph) => paragraph.textContent)).toStrictEqual([
      "First paragraph",
      "Second paragraph",
    ]);
    expect(paragraphs.map((paragraph) => paragraph.className)).toStrictEqual([
      styles.text,
      styles.text,
    ]);

    const list = screen.getByRole("list");
    expect(list.className).toBe(styles.text);
    expect(
      screen.getAllByRole("listitem").map((item) => item.textContent),
    ).toStrictEqual(["First detail", "Second detail"]);
  });

  it("renders the actions in order", () => {
    render(<PageView page={page} logo={logo} />);

    const actions = screen.getAllByRole("link");
    expect(actions.map((action) => action.textContent)).toStrictEqual([
      "First action",
      "Second action",
    ]);
    expect(actions[0].parentElement?.className).toBe(styles.actions);
  });

  it("does not render a list when the page has no details", () => {
    render(<PageView page={{ ...page, details: [] }} logo={logo} />);

    expect(screen.queryByRole("list")).toBeNull();
  });
});
