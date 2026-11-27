import type { Metadata } from "next";
import { aboutPage } from "@/models/about-page";
import { contactPage } from "@/models/contact-page";
import { homePage } from "@/models/home-page";
import { siteModel } from "@/models/site";
import type { PageModel, PageViewModel, SiteModel } from "@/models/types";

type PageKey = "home" | "about" | "contact";

const pages: Readonly<Record<PageKey, PageModel>> = {
  home: homePage,
  about: aboutPage,
  contact: contactPage,
};

export class PageController {
  private static instance: PageController | undefined;

  private constructor() {}

  static getInstance(): PageController {
    if (PageController.instance === undefined) {
      PageController.instance = new PageController();
    }
    return PageController.instance;
  }

  getSite(): SiteModel {
    return siteModel;
  }

  getPageView(key: PageKey): PageViewModel {
    return { page: pages[key], logo: siteModel.logo };
  }

  getRootMetadata(): Metadata {
    return { title: siteModel.title, description: siteModel.description };
  }

  getPageMetadata(key: PageKey): Metadata {
    const { title } = pages[key];
    return title === undefined ? {} : { title };
  }
}

export const pageController = PageController.getInstance();
