import HomeInteractions from "@/components/home/HomeInteractions";
import HeroSection from "@/components/home/HeroSection";
import FeatureSection from "@/components/home/FeatureSection";
import ShopCategorySection from "@/components/home/ShopCategorySection";
import ShopBanners from "@/components/home/ShopBanners";
import FoodMenuSection from "@/components/home/FoodMenuSection";
import DiscountFoodSection from "@/components/home/DiscountFoodSection";
import DiscountBannerSection from "@/components/home/DiscountBannerSection";
import PromoBannersSection from "@/components/home/PromoBannersSection";
import ComboOfferSection from "@/components/home/ComboOfferSection";
import BestDeliverySection from "@/components/home/BestDeliverySection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import NewsSection from "@/components/home/NewsSection";
import ContactSection from "@/components/home/ContactSection";
import SiteFooter from "@/components/layout/SiteFooter";

export default function Home1PageContent() {
  return (
    <div className="bg-white home-1-page">
      <div className="preloader">
        <div className="loader" />
      </div>
      <button id="back-top" className="back-to-top">
        <i className="fa-regular fa-arrow-up" />
      </button>
      <div className="mouseCursor cursor-outer" />
      <div className="mouseCursor cursor-inner" />
      <HomeInteractions />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <HeroSection />
          <FeatureSection />
          <ShopCategorySection />
          <ShopBanners />
          <FoodMenuSection />
          <DiscountFoodSection />
          <DiscountBannerSection />
          <PromoBannersSection />
          <ComboOfferSection />
          <BestDeliverySection />
          <TestimonialsSection />
          <NewsSection />
          <ContactSection />
          <SiteFooter />
        </div>
      </div>
    </div>
  );
}
