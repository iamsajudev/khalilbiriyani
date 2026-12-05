import { HistoryIntro, HistoryTimeline } from "@/components/company/HistorySections";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";

export default function HistoryPage() {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="Our History" />
        <HistoryIntro />
        <HistoryTimeline />
        <InstagramStrip />
      </main>
      <InnerPageFooter />
    </>
  );
}
