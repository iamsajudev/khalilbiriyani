import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import NewsDetailsContent from "@/components/blog/NewsDetailsContent";

export default function NewsDetailsPage() {
  return (
    <>
      <InnerPageInteractions />
      <PageBreadcrumb title="Blog  Details" />
      <NewsDetailsContent />
      <InstagramStrip />
      <InnerPageFooter />
    </>
  );
}
