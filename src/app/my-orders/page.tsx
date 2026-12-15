import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import MyOrdersContent from "@/components/shop/MyOrdersContent";

export default function MyOrdersPage() {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="My orders" />
        <MyOrdersContent />
      </main>
      <InnerPageFooter />
    </>
  );
}
