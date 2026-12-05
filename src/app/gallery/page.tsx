import GalleryGrid from "@/components/company/GalleryGrid";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";

export default function GalleryPage() {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="Our Gallery" />
        <GalleryGrid />
        <InstagramStrip />
      </main>
      <InnerPageFooter />
    </>
  );
}
