import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import ShopCatalog from "@/components/shop/ShopCatalog";

export default function ShopGridSidebarPage() {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb
          title="SHOP Grid SIDEBAR"
          breadcrumbLabel="Shop Grid Sidebar"
        />
        <ShopCatalog initialView="grid" sidebar />
        <InstagramStrip />
      </main>
      <InnerPageFooter />
    </>
  );
}
