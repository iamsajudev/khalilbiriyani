import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import OrderTrackingForm from "@/components/utility/OrderTrackingForm";

export default function OrderTrackingPage() {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="Order Tracking" />
        <OrderTrackingForm />
      </main>
      <InnerPageFooter />
    </>
  );
}
