import type { PageModel } from "./types";

export const contactPage: PageModel = {
  title: "Kontakt",
  heading: [{ kind: "text", text: "Kontakt" }],
  paragraphs: [
    [
      {
        kind: "text",
        text: "Masz pytanie albo pomysł na współpracę? Napisz do nas lub zadzwoń. Odpowiadamy w dni robocze.",
      },
    ],
  ],
  details: [
    [
      { kind: "text", text: "E-mail: " },
      { kind: "link", text: "kontakt@example.com", href: "mailto:kontakt@example.com" },
    ],
    [
      { kind: "text", text: "Telefon: " },
      { kind: "emphasis", text: "+48 000 000 000" },
    ],
    [
      { kind: "text", text: "Adres: " },
      { kind: "emphasis", text: "ul. Przykładowa 1, 00-000 Miasto" },
    ],
  ],
  actions: [
    { label: "Strona główna", href: "/", variant: "primary", external: false },
    { label: "O nas", href: "/about", variant: "secondary", external: false },
  ],
};
