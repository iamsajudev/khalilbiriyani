import VariantInteractions from "@/components/home-variants/index-2/VariantInteractions";
import HeroSection from "@/components/home-variants/index-2/HeroSection";
import SupportFeaturesSection from "@/components/home-variants/index-2/SupportFeaturesSection";
import ShopCategorySection from "@/components/home-variants/index-2/ShopCategorySection";
import BestFoodMenuSection from "@/components/home-variants/index-2/BestFoodMenuSection";
import HighlightSection from "@/components/home-variants/index-2/HighlightSection";
import FoodBannersSection from "@/components/home-variants/index-2/FoodBannersSection";
import BestSellerSection from "@/components/home-variants/index-2/BestSellerSection";
import ComboOfferSection from "@/components/home-variants/index-2/ComboOfferSection";
import SpecialMenuSection from "@/components/home-variants/index-2/SpecialMenuSection";
import CounterSection from "@/components/home-variants/index-2/CounterSection";
import TeamSection from "@/components/home-variants/index-2/TeamSection";
import TestimonialSection from "@/components/home-variants/index-2/TestimonialSection";
import GallerySection from "@/components/home-variants/index-2/GallerySection";
import NewsSection from "@/components/home-variants/index-2/NewsSection";
import InstagramSection from "@/components/home-variants/index-2/InstagramSection";
import NewsletterSection from "@/components/home-variants/index-2/NewsletterSection";
import VariantFooter from "@/components/home-variants/index-2/VariantFooter";

export default function Index2PageContent() {
  return (
    <div className="bg-white home-2-page">
      <div className="preloader">
        <div className="loader" />
      </div>
      <button id="back-top" className="back-to-top">
        <i className="fa-regular fa-arrow-up" />
      </button>
      <div className="mouseCursor cursor-outer" />
      <div className="mouseCursor cursor-inner" />
      <VariantInteractions />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <HeroSection />
          <SupportFeaturesSection />
          <ShopCategorySection />
          <BestFoodMenuSection />
          <HighlightSection />
          <FoodBannersSection />
          <BestSellerSection />
          <ComboOfferSection />
          <SpecialMenuSection />
          <CounterSection />
          <TeamSection />
          <TestimonialSection />
          <GallerySection />
          <NewsSection />
          <InstagramSection />
          <NewsletterSection />
          <VariantFooter />
        </div>
      </div>
    </div>
  );
}
