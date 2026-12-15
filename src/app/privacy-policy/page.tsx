import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import PrivacyPolicyTabs from "@/components/utility/PrivacyPolicyTabs";

export default function PrivacyPolicyPage() {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="Privacy Policy" />
        <PrivacyPolicyTabs />
      </main>
      <InnerPageFooter />
    </>
  );
}
