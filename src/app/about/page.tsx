import BestDeliverySection from "@/components/home/BestDeliverySection";
import DiscountFoodSection from "@/components/home/DiscountFoodSection";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import {
  AboutDiscountBannerSection,
  AboutFoodMenuSection,
  AboutGallerySection,
  AboutNewsSection,
  AboutTestimonialsSection,
  AboutWhyChooseSection,
} from "@/components/inner-pages/about/AboutSections";

export default function AboutPage() {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="About us" />
        <AboutWhyChooseSection />
        <DiscountFoodSection />
        <AboutFoodMenuSection />
        <AboutGallerySection />
        <BestDeliverySection />
        <AboutDiscountBannerSection />
        <AboutTestimonialsSection />
        <AboutNewsSection />
        <InstagramStrip />
      </main>
      <InnerPageFooter />
    </>
  );
}
