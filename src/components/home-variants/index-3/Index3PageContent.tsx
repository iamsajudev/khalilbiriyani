import Index3Interactions from "@/components/home-variants/index-3/Index3Interactions";
import Index3Hero from "@/components/home-variants/index-3/Index3Hero";
import Index3Features from "@/components/home-variants/index-3/Index3Features";
import Index3FoodCategory from "@/components/home-variants/index-3/Index3FoodCategory";
import Index3WhyChooseUs from "@/components/home-variants/index-3/Index3WhyChooseUs";
import Index3Offers from "@/components/home-variants/index-3/Index3Offers";
import Index3FoodMenu from "@/components/home-variants/index-3/Index3FoodMenu";
import Index3SpecialDelivery from "@/components/home-variants/index-3/Index3SpecialDelivery";
import Index3BestSellers from "@/components/home-variants/index-3/Index3BestSellers";
import Index3Testimonials from "@/components/home-variants/index-3/Index3Testimonials";
import Index3BestDelivery from "@/components/home-variants/index-3/Index3BestDelivery";
import Index3Booking from "@/components/home-variants/index-3/Index3Booking";
import Index3Footer from "@/components/home-variants/index-3/Index3Footer";

export default function Index3PageContent() {
  return (
    <div className="bg-white home-3-page">
      <div className="preloader">
        <div className="loader" />
      </div>
      <button id="back-top" className="back-to-top">
        <i className="fa-regular fa-arrow-up" />
      </button>
      <div className="mouseCursor cursor-outer" />
      <div className="mouseCursor cursor-inner" />
      <Index3Interactions />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <Index3Hero />
          <Index3Features />
          <Index3FoodCategory />
          <Index3WhyChooseUs />
          <Index3Offers />
          <Index3FoodMenu />
          <Index3SpecialDelivery />
          <Index3BestSellers />
          <Index3Testimonials />
          <Index3BestDelivery />
          <Index3Booking />
          <Index3Footer />
        </div>
      </div>
    </div>
  );
}
