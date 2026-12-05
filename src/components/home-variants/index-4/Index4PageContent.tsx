import Index4Interactions from "@/components/home-variants/index-4/Index4Interactions";
import Index4Hero from "@/components/home-variants/index-4/Index4Hero";
import Index4WhyChooseUs from "@/components/home-variants/index-4/Index4WhyChooseUs";
import Index4FoodCategories from "@/components/home-variants/index-4/Index4FoodCategories";
import Index4ShopDrinks from "@/components/home-variants/index-4/Index4ShopDrinks";
import Index4BestSelling from "@/components/home-variants/index-4/Index4BestSelling";
import Index4FoodMenu from "@/components/home-variants/index-4/Index4FoodMenu";
import Index4DiscountBanner from "@/components/home-variants/index-4/Index4DiscountBanner";
import Index4Cta from "@/components/home-variants/index-4/Index4Cta";
import Index4Testimonials from "@/components/home-variants/index-4/Index4Testimonials";
import Index4Gallery from "@/components/home-variants/index-4/Index4Gallery";
import Index4News from "@/components/home-variants/index-4/Index4News";
import Index4Instagram from "@/components/home-variants/index-4/Index4Instagram";
import Index4Brands from "@/components/home-variants/index-4/Index4Brands";
import Index4Footer from "@/components/home-variants/index-4/Index4Footer";

export default function Index4PageContent() {
  return (
    <div className="bg-white home-4-page">
      <div className="preloader">
        <div className="loader" />
      </div>
      <button id="back-top" className="back-to-top">
        <i className="fa-regular fa-arrow-up" />
      </button>
      <div className="mouseCursor cursor-outer" />
      <div className="mouseCursor cursor-inner" />
      <Index4Interactions />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <Index4Hero />
          <Index4WhyChooseUs />
          <Index4FoodCategories />
          <Index4ShopDrinks />
          <Index4BestSelling />
          <Index4FoodMenu />
          <Index4DiscountBanner />
          <Index4Cta />
          <Index4Testimonials />
          <Index4Gallery />
          <Index4News />
          <Index4Instagram />
          <Index4Brands />
          <Index4Footer />
        </div>
      </div>
    </div>
  );
}
