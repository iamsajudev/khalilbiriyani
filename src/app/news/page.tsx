import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import NewsStandardContent from "@/components/blog/NewsStandardContent";

export default function NewsPage() {
  return (
    <>
      <InnerPageInteractions />
      <PageBreadcrumb title="Blog Standard" />
      <NewsStandardContent />
      <InstagramStrip />
      <InnerPageFooter />
    </>
  );
}
