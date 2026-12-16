import SiteFooter from "@/components/layout/SiteFooter";
import OriginalHomeScripts, {
  type OriginalScript,
} from "@/components/home/OriginalHomeScripts";
import HeroSection from "@/components/home/sections/HeroSection";
import CategorySection from "@/components/home/sections/CategorySection";
import PromotionBannersSection from "@/components/home/sections/PromotionBannersSection";
import HowItWorksSection from "@/components/home/sections/HowItWorksSection";
import PremiumFeaturesSection from "@/components/home/sections/PremiumFeaturesSection";
import MenuHighlightsSection from "@/components/home/sections/MenuHighlightsSection";
import CallToActionSection from "@/components/home/sections/CallToActionSection";
import TestimonialsSection from "@/components/home/sections/TestimonialsSection";
import NewsSection from "@/components/home/sections/NewsSection";
import BookingSection from "@/components/home/sections/BookingSection";
import FAQSection from "@/components/home/sections/FAQSection";
import DeliveryFeaturesSection from "@/components/home/sections/DeliveryFeaturesSection";
import CustomBanner from "./sections/CustomBanner";

const scripts: OriginalScript[] = [
  { src: "/assets/js/jquery-3.7.1.min.js" },
  { src: "/assets/js/bootstrap.bundle.min.js" },
  { src: "/assets/js/gsap.min.js" },
  { src: "/assets/js/ScrollTrigger.min.js" },
  { src: "/assets/js/ScrollSmoother.min.js" },
  { src: "/assets/js/SplitText.min.js" },
  { src: "/assets/js/swiper-bundle.min.js" },
  { src: "/assets/js/wow.min.js" },
  { src: "/assets/js/main.js" },
];

export default function HomePage() {
  return (
    <div className="legacy-home-page">
      <OriginalHomeScripts scripts={scripts} />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <div className="page-wrapper">
              <HeroSection />
              <CategorySection />
              <PromotionBannersSection />
              <HowItWorksSection />
              <CustomBanner />
              <PremiumFeaturesSection />
              <MenuHighlightsSection />
              <CallToActionSection />
              <TestimonialsSection />
              <NewsSection />
              <BookingSection />
              <FAQSection />
              <DeliveryFeaturesSection />
            </div>
          </main>
          <SiteFooter />
        </div>
      </div>
      <div className="mouseCursor cursor-outer" />
      <div className="mouseCursor cursor-inner" />
    </div>
  );
}
