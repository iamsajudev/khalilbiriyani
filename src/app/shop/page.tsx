import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import ShopCatalog from "@/components/shop/ShopCatalog";

export default function ShopPage() {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="SHOP" />
        <ShopCatalog initialView="grid" sidebar />
        <InstagramStrip />
      </main>
      <InnerPageFooter />
    </>
  );
}
