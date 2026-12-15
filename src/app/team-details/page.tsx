import TeamDetails from "@/components/company/TeamDetails";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";

export default function TeamDetailsPage() {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="Chefs Details" />
        <TeamDetails />
        <InstagramStrip />
      </main>
      <InnerPageFooter />
    </>
  );
}
