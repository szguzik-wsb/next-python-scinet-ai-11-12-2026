import type { PageModel } from "./types";

const utmParameters =
  "utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app";

export const homePage: PageModel = {
  heading: [
    { kind: "text", text: "Cześć, edytuj plik " },
    { kind: "code", text: "page.tsx" },
    { kind: "text", text: "." },
  ],
  paragraphs: [
    [
      {
        kind: "text",
        text: "Szukasz punktu wyjścia albo dalszych wskazówek? Zajrzyj do ",
      },
      {
        kind: "link",
        text: "szablonów",
        href: `https://vercel.com/templates?framework=next.js&${utmParameters}`,
      },
      { kind: "text", text: " albo do " },
      {
        kind: "link",
        text: "centrum nauki",
        href: `https://nextjs.org/learn?${utmParameters}`,
      },
      { kind: "text", text: "." },
    ],
  ],
  details: [],
  actions: [
    {
      label: "Wdróż teraz",
      href: `https://vercel.com/new?${utmParameters}`,
      variant: "primary",
      external: true,
      icon: { src: "/vercel.svg", alt: "Znak Vercel", width: 16, height: 14 },
    },
    {
      label: "Dokumentacja",
      href: `https://nextjs.org/docs?${utmParameters}`,
      variant: "secondary",
      external: true,
    },
  ],
};
