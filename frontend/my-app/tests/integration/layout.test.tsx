import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

const fonts = vi.hoisted(() => ({
  Geist: vi.fn(() => ({ variable: "geist-sans-variable" })),
  Geist_Mono: vi.fn(() => ({ variable: "geist-mono-variable" })),
}));

vi.mock("next/font/google", () => fonts);

const { default: RootLayout, metadata } = await import("@/app/layout");

const fontCalls = {
  sans: [...fonts.Geist.mock.calls],
  mono: [...fonts.Geist_Mono.mock.calls],
};

function renderLayout(): Document {
  const html = renderToStaticMarkup(
    <RootLayout params={Promise.resolve({})}>
      <p>Child content</p>
    </RootLayout>,
  );
  return new DOMParser().parseFromString(html, "text/html");
}

describe("root layout", () => {
  it("configures the Geist fonts", () => {
    expect(fontCalls.sans).toStrictEqual([
      [{ variable: "--font-geist-sans", subsets: ["latin"] }],
    ]);
    expect(fontCalls.mono).toStrictEqual([
      [{ variable: "--font-geist-mono", subsets: ["latin"] }],
    ]);
  });

  it("has the Polish site metadata", () => {
    expect(metadata).toStrictEqual({
      title: "Aplikacja Next.js",
      description: "Wygenerowano przez create-next-app",
    });
  });

  it("renders a Polish document with the fonts", () => {
    const html = renderLayout().documentElement;

    expect(html.getAttribute("lang")).toBe("pl");
    expect(html.className).toBe(
      "geist-sans-variable geist-mono-variable h-full antialiased",
    );
  });

  it("renders the navigation bar before the page content", () => {
    const body = renderLayout().body;

    expect(body.className).toBe("min-h-full flex flex-col");
    expect(body.firstElementChild?.tagName).toBe("HEADER");
    expect(body.lastElementChild?.textContent).toBe("Child content");
    expect(
      Array.from(body.querySelectorAll("nav a")).map((link) => [
        link.textContent,
        link.getAttribute("href"),
      ]),
    ).toStrictEqual([
      ["Strona główna", "/"],
      ["O nas SPA", "/about"],
      ["O nas MPA", "http://localhost:3000/about"],
      ["Kontakt", "/contact"],
    ]);
  });

  it("matches the rendered markup", () => {
    expect(renderLayout().documentElement.outerHTML).toMatchSnapshot();
  });
});
