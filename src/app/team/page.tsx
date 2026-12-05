import TeamGrid from "@/components/company/TeamGrid";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";

export default function TeamPage() {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="Our Chefs" />
        <TeamGrid />
        <InstagramStrip />
      </main>
      <InnerPageFooter />
    </>
  );
}
