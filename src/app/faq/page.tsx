import FAQAccordion from "@/components/company/FAQAccordion";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";

export default function FAQPage() {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="OUR FAQ’S" breadcrumbLabel="Our Faq’s" />
        <FAQAccordion />
        <InstagramStrip />
      </main>
      <InnerPageFooter />
    </>
  );
}
