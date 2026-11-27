import type { SiteModel } from "./types";

export const siteModel: SiteModel = {
  lang: "pl",
  title: "Aplikacja Next.js",
  description: "Wygenerowano przez create-next-app",
  logo: { src: "/next.svg", alt: "Logo Next.js", width: 100, height: 20 },
  navigation: [
    { label: "Strona główna", href: "/", fullReload: false },
    { label: "O nas SPA", href: "/about", fullReload: false },
    { label: "O nas MPA", href: "http://localhost:3000/about", fullReload: true },
    { label: "Kontakt", href: "/contact", fullReload: false },
  ],
};
