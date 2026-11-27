import { expect, test, type Page } from "@playwright/test";

type MarkedWindow = Window & { pageMarker?: boolean };

async function markCurrentDocument(page: Page): Promise<void> {
  await page.evaluate(() => {
    (window as MarkedWindow).pageMarker = true;
  });
}

async function isDocumentMarked(page: Page): Promise<boolean> {
  return page.evaluate(() => (window as MarkedWindow).pageMarker === true);
}

function navLink(page: Page, name: string) {
  return page.getByRole("navigation").getByRole("link", { name, exact: true });
}

test.describe("home page", () => {
  test("shows the Polish greeting and the navigation bar", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle("Aplikacja Next.js");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Cześć, edytuj plik page.tsx.",
    );
    await expect(page.getByRole("navigation").getByRole("link")).toHaveText([
      "Strona główna",
      "O nas SPA",
      "O nas MPA",
      "Kontakt",
    ]);
  });

  test("opens external actions in a new tab", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("link", { name: "Wdróż teraz" })).toHaveAttribute(
      "target",
      "_blank",
    );
    await expect(page.getByRole("link", { name: "Dokumentacja" })).toHaveAttribute(
      "target",
      "_blank",
    );
  });
});

test.describe("navigation bar", () => {
  test("O nas SPA opens the about page without a full page reload", async ({ page }) => {
    await page.goto("/");
    await markCurrentDocument(page);

    await navLink(page, "O nas SPA").click();

    await expect(page).toHaveURL(/\/about$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("O nas");
    expect(await isDocumentMarked(page)).toBe(true);
  });

  test("O nas MPA opens the about page with a full page reload", async ({ page }) => {
    await page.goto("/");
    await markCurrentDocument(page);

    await navLink(page, "O nas MPA").click();

    await expect(page).toHaveURL(/\/about$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("O nas");
    expect(await isDocumentMarked(page)).toBe(false);
  });

  test("Kontakt opens the contact page", async ({ page }) => {
    await page.goto("/about");

    await navLink(page, "Kontakt").click();

    await expect(page).toHaveURL(/\/contact$/);
    await expect(page).toHaveTitle("Kontakt");
    await expect(page.getByRole("listitem")).toHaveText([
      "E-mail: kontakt@example.com",
      "Telefon: +48 000 000 000",
      "Adres: ul. Przykładowa 1, 00-000 Miasto",
    ]);
  });

  test("Strona główna opens the home page", async ({ page }) => {
    await page.goto("/contact");

    await navLink(page, "Strona główna").click();

    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Cześć, edytuj plik page.tsx.",
    );
  });
});

test.describe("page actions", () => {
  test("the about page links to the home and contact pages", async ({ page }) => {
    await page.goto("/about");
    await expect(page).toHaveTitle("O nas");

    await page.getByRole("main").getByRole("link", { name: "Kontakt" }).click();
    await expect(page).toHaveURL(/\/contact$/);

    await page.getByRole("main").getByRole("link", { name: "Strona główna" }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  test("the contact page links to the about page", async ({ page }) => {
    await page.goto("/contact");

    await page.getByRole("main").getByRole("link", { name: "O nas", exact: true }).click();

    await expect(page).toHaveURL(/\/about$/);
  });
});
