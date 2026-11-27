import type { Metadata } from "next";
import { pageController } from "@/controllers/page-controller";
import { PageView } from "@/views/page-view";

export const metadata: Metadata = pageController.getPageMetadata("about");

export default function AboutPage() {
  return <PageView {...pageController.getPageView("about")} />;
}
