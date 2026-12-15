import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import ViewOrderTrackingContent from "@/components/utility/ViewOrderTrackingContent";

export default function ViewOrderTrackingPage() {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="View Tracking" />
        <ViewOrderTrackingContent />
      </main>
      <InnerPageFooter />
    </>
  );
}
