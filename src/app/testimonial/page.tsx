import Testimonials from "@/components/company/Testimonials";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";

export default function TestimonialPage() {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="TESTIMONIALS" />
        <Testimonials />
        <InstagramStrip />
      </main>
      <InnerPageFooter />
    </>
  );
}
