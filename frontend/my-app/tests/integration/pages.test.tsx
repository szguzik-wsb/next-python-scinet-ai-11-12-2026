import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import AboutPage, { metadata as aboutMetadata } from "@/app/about/page";
import ContactPage, { metadata as contactMetadata } from "@/app/contact/page";
import HomePage from "@/app/page";

function actionHrefs(): (string | null)[] {
  return screen
    .getAllByRole("link")
    .filter((link) => link.closest("p, li") === null)
    .map((link) => link.getAttribute("href"));
}

describe("home page", () => {
  it("renders the Polish content", () => {
    render(<HomePage />);

    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
      "Cześć, edytuj plik page.tsx.",
    );
    expect(screen.getByRole("link", { name: "szablonów" }).getAttribute("href")).toBe(
      "https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app",
    );
    expect(screen.getByRole("link", { name: "centrum nauki" }).getAttribute("href")).toBe(
      "https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app",
    );
    const deployLink = screen.getByRole("img", { name: "Znak Vercel" }).closest("a");
    expect(deployLink?.textContent).toBe("Wdróż teraz");
    expect(deployLink?.getAttribute("target")).toBe("_blank");
    expect(actionHrefs()).toStrictEqual([
      "https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app",
      "https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app",
    ]);
    expect(screen.queryByRole("list")).toBeNull();
  });

  it("matches the rendered markup", () => {
    const { container } = render(<HomePage />);
    expect(container.innerHTML).toMatchSnapshot();
  });
});

describe("about page", () => {
  it("has its own title", () => {
    expect(aboutMetadata).toStrictEqual({ title: "O nas" });
  });

  it("renders the Polish content", () => {
    render(<AboutPage />);

    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("O nas");
    expect(screen.getByText(/^Jesteśmy niewielkim zespołem/)).toBeDefined();
    expect(screen.getByText(/^Stawiamy na prosty kod/)).toBeDefined();
    expect(screen.getByRole("link", { name: "Strona główna" }).getAttribute("target")).toBeNull();
    expect(actionHrefs()).toStrictEqual(["/", "/contact"]);
    expect(screen.queryByRole("list")).toBeNull();
  });

  it("matches the rendered markup", () => {
    const { container } = render(<AboutPage />);
    expect(container.innerHTML).toMatchSnapshot();
  });
});

describe("contact page", () => {
  it("has its own title", () => {
    expect(contactMetadata).toStrictEqual({ title: "Kontakt" });
  });

  it("renders the Polish content", () => {
    render(<ContactPage />);

    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Kontakt");
    expect(screen.getByText(/^Masz pytanie albo pomysł na współpracę\?/)).toBeDefined();
    expect(
      screen.getAllByRole("listitem").map((item) => item.textContent),
    ).toStrictEqual([
      "E-mail: kontakt@example.com",
      "Telefon: +48 000 000 000",
      "Adres: ul. Przykładowa 1, 00-000 Miasto",
    ]);
    expect(screen.getByRole("link", { name: "kontakt@example.com" }).getAttribute("href")).toBe(
      "mailto:kontakt@example.com",
    );
    expect(actionHrefs()).toStrictEqual(["/", "/about"]);
  });

  it("matches the rendered markup", () => {
    const { container } = render(<ContactPage />);
    expect(container.innerHTML).toMatchSnapshot();
  });
});
