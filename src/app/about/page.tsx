import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import AboutWhyChooseUs from "@/components/inner-pages/about/AboutWhyChooseUs";
import AboutFoodMenu from "@/components/inner-pages/about/AboutFoodMenu";
import AboutSpecialDelivery from "@/components/inner-pages/about/AboutSpecialDelivery";
import AboutBooking from "@/components/inner-pages/about/AboutBooking";

export default function AboutPage() {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="About us" />
        <AboutWhyChooseUs />
        <AboutSpecialDelivery />
        <AboutFoodMenu />
        <AboutBooking />
        <InstagramStrip />
      </main>
      <InnerPageFooter />
    </>
  );
}
