import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import CheckoutForm from "@/components/shop/CheckoutForm";

export default function CheckoutPage() {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="Checkout" />
        <CheckoutForm />
        <InstagramStrip />
      </main>
      <InnerPageFooter />
    </>
  );
}
