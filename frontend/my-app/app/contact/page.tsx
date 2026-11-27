import type { Metadata } from "next";
import { pageController } from "@/controllers/page-controller";
import { PageView } from "@/views/page-view";

export const metadata: Metadata = pageController.getPageMetadata("contact");

export default function ContactPage() {
  return <PageView {...pageController.getPageView("contact")} />;
}
