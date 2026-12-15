import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import NewsGridContent from "@/components/blog/NewsGridContent";

export default function NewsGridPage() {
  return (
    <>
      <InnerPageInteractions />
      <PageBreadcrumb title="Our Blog Gird" />
      <NewsGridContent />
      <InstagramStrip />
      <InnerPageFooter />
    </>
  );
}
