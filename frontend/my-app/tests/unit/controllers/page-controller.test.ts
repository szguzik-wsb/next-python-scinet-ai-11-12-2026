import { describe, expect, it } from "vitest";
import { PageController, pageController } from "@/controllers/page-controller";
import { aboutPage } from "@/models/about-page";
import { contactPage } from "@/models/contact-page";
import { homePage } from "@/models/home-page";
import { siteModel } from "@/models/site";

describe("PageController", () => {
  it("is a Singleton", () => {
    expect(PageController.getInstance()).toBe(PageController.getInstance());
    expect(pageController).toBe(PageController.getInstance());
  });

  it("returns the site model", () => {
    expect(pageController.getSite()).toBe(siteModel);
  });

  it.each([
    ["home", homePage],
    ["about", aboutPage],
    ["contact", contactPage],
  ] as const)("returns the view model of the %s page", (key, page) => {
    expect(pageController.getPageView(key)).toStrictEqual({
      page,
      logo: siteModel.logo,
    });
  });

  it("returns the root metadata", () => {
    expect(pageController.getRootMetadata()).toStrictEqual({
      title: siteModel.title,
      description: siteModel.description,
    });
  });

  it("returns empty metadata for a page without its own title", () => {
    expect(pageController.getPageMetadata("home")).toStrictEqual({});
  });

  it.each([
    ["about", aboutPage],
    ["contact", contactPage],
  ] as const)("returns metadata with the title of the %s page", (key, page) => {
    expect(pageController.getPageMetadata(key)).toStrictEqual({
      title: page.title,
    });
  });
});
