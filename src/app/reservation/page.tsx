import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import BrandSlider from "@/components/inner-pages/BrandSlider";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import {
  ReservationBookingSection,
  ReservationFeatureSection,
} from "@/components/inner-pages/reservation/ReservationSections";

export default function ReservationPage() {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="RESERVATION" />
        <ReservationFeatureSection />
        <ReservationBookingSection />
        <BrandSlider />
        <InstagramStrip />
      </main>
      <InnerPageFooter />
    </>
  );
}
