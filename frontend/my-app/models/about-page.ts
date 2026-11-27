import type { PageModel } from "./types";

export const aboutPage: PageModel = {
  title: "O nas",
  heading: [{ kind: "text", text: "O nas" }],
  paragraphs: [
    [
      {
        kind: "text",
        text: "Jesteśmy niewielkim zespołem, który tworzy aplikacje internetowe. Łączymy szybki frontend w Next.js z wygodnym backendem w FastAPI.",
      },
    ],
    [
      {
        kind: "text",
        text: "Stawiamy na prosty kod, czytelny wygląd i stały kontakt z klientem. To jest przykładowy tekst, który można zastąpić prawdziwym opisem.",
      },
    ],
  ],
  details: [],
  actions: [
    { label: "Strona główna", href: "/", variant: "primary", external: false },
    { label: "Kontakt", href: "/contact", variant: "secondary", external: false },
  ],
};
