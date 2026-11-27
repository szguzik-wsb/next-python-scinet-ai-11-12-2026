import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { NavBar } from "@/views/nav-bar";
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

describe("NavBar", () => {
  it("renders the navigation items in order", () => {
    const { container } = render(
      <NavBar
        items={[
          { label: "Client side", href: "/client", fullReload: false },
          { label: "Full reload", href: "http://localhost/full", fullReload: true },
        ]}
      />,
    );

    const header = container.querySelector("header");
    expect(header?.className).toBe(styles.header);

    const nav = screen.getByRole("navigation");
    expect(nav.parentElement).toBe(header);
    expect(nav.className).toBe(styles.nav);

    const links = screen.getAllByRole("link");
    expect(links.map((link) => link.textContent)).toStrictEqual([
      "Client side",
      "Full reload",
    ]);
    expect(links.map((link) => link.getAttribute("href"))).toStrictEqual([
      "/client",
      "http://localhost/full",
    ]);
    expect(links.map((link) => link.className)).toStrictEqual([
      styles.navLink,
      styles.navLink,
    ]);
  });

  it("uses a Next.js link for client side navigation and a plain link for a full reload", () => {
    render(
      <NavBar
        items={[
          { label: "Client side", href: "/client", fullReload: false },
          { label: "Full reload", href: "http://localhost/full", fullReload: true },
        ]}
      />,
    );

    expect(
      screen.getByRole("link", { name: "Client side" }).hasAttribute("data-next-link"),
    ).toBe(true);
    expect(
      screen.getByRole("link", { name: "Full reload" }).hasAttribute("data-next-link"),
    ).toBe(false);
  });
});
