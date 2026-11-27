import { pageController } from "@/controllers/page-controller";
import { PageView } from "@/views/page-view";

export default function HomePage() {
  return <PageView {...pageController.getPageView("home")} />;
}
