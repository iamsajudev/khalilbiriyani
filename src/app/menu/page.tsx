import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import ShopCatalog from "@/components/shop/ShopCatalog";

export default function MenuPage() {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="OUR MENU" />
        <ShopCatalog />
      </main>
      <InnerPageFooter />
    </>
  );
}
