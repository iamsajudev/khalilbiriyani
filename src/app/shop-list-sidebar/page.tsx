import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import ShopCatalog from "@/components/shop/ShopCatalog";

export default function ShopListSidebarPage() {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb
          title="SHOP List SIDEBAR"
          breadcrumbLabel="Shop List Sidebar"
        />
        <ShopCatalog initialView="list" sidebar />
        <InstagramStrip />
      </main>
      <InnerPageFooter />
    </>
  );
}
