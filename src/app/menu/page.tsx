import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import {
  BestFoodMenuSection,
  BestSellingFoodSection,
  SpecialMenuBanner,
} from "@/components/inner-pages/menu/MenuSections";

export default function MenuPage() {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="OUR MENU" />
        <BestSellingFoodSection />
        <SpecialMenuBanner />
        <BestFoodMenuSection />
        <InstagramStrip />
      </main>
      <InnerPageFooter />
    </>
  );
}
