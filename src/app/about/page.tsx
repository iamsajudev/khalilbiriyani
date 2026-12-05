import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import Index3WhyChooseUs from "@/components/home-variants/index-3/Index3WhyChooseUs";
import Index3FoodMenu from "@/components/home-variants/index-3/Index3FoodMenu";
import Index3SpecialDelivery from "@/components/home-variants/index-3/Index3SpecialDelivery";
import Index3Booking from "@/components/home-variants/index-3/Index3Booking";

export default function AboutPage() {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="About us" />
        <Index3WhyChooseUs />
        <Index3SpecialDelivery />
        <Index3FoodMenu />
        <Index3Booking />
        <InstagramStrip />
      </main>
      <InnerPageFooter />
    </>
  );
}
