import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import {
  ContactLocationsSection,
  ContactMapFormSection,
} from "@/components/inner-pages/contact/ContactSections";

export default function ContactPage() {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="Contact Us" />
        <ContactLocationsSection />
        <ContactMapFormSection />
        <InstagramStrip />
      </main>
      <InnerPageFooter />
    </>
  );
}
