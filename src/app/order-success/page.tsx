import { Suspense } from "react";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import OrderSuccessContent from "@/components/shop/OrderSuccessContent";

export default function OrderSuccessPage() {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="Order confirmation" />
        <Suspense fallback={<p className="section-padding text-center">Loading confirmation...</p>}>
          <OrderSuccessContent />
        </Suspense>
      </main>
      <InnerPageFooter />
    </>
  );
}
