import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { ActionButton } from "@/views/action-button";
import { styles } from "@/views/styles";

vi.mock("next/link", () => ({
  default: ({
    href,
    className,
    children,
  }: {
    href: string;
    className: string;
    children: ReactNode;
  }) => (
    <a data-next-link="" href={href} className={className}>
      {children}
    </a>
  ),
}));

describe("ActionButton", () => {
  it("renders an internal action as a Next.js link", () => {
    render(
      <ActionButton
        action={{ label: "Home", href: "/", variant: "primary", external: false }}
      />,
    );

    const link = screen.getByRole("link", { name: "Home" });
    expect(link.hasAttribute("data-next-link")).toBe(true);
    expect(link.getAttribute("href")).toBe("/");
    expect(link.className).toBe(styles.button.primary);
    expect(link.hasAttribute("target")).toBe(false);
    expect(link.querySelector("img")).toBeNull();
  });

  it("renders an external action as a link that opens a new tab", () => {
    render(
      <ActionButton
        action={{
          label: "Docs",
          href: "https://example.com/docs",
          variant: "secondary",
          external: true,
        }}
      />,
    );

    const link = screen.getByRole("link", { name: "Docs" });
    expect(link.hasAttribute("data-next-link")).toBe(false);
    expect(link.getAttribute("href")).toBe("https://example.com/docs");
    expect(link.className).toBe(styles.button.secondary);
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
  });

  it("renders the icon before the label", () => {
    render(
      <ActionButton
        action={{
          label: "Deploy",
          href: "https://example.com/new",
          variant: "primary",
          external: true,
          icon: { src: "/icon.svg", alt: "Icon", width: 16, height: 14 },
        }}
      />,
    );

    const icon = screen.getByRole("img", { name: "Icon" });
    const link = screen.getByRole("link");
    expect(link.firstChild).toBe(icon);
    expect(link.textContent).toBe("Deploy");
    expect(icon.getAttribute("src")).toBe("/icon.svg");
    expect(icon.getAttribute("width")).toBe("16");
    expect(icon.getAttribute("height")).toBe("14");
    expect(icon.getAttribute("class")).toBe(styles.actionIcon);
  });
});
