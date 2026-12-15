import { Suspense } from "react";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import ShopCatalog from "@/components/shop/ShopCatalog";

type ShopPageProps = {
  searchParams: Promise<{ category?: string | string[] }>;
};

async function ShopCatalogWithCategory({ searchParams }: ShopPageProps) {
  const { category } = await searchParams;
  const initialCategory = Array.isArray(category) ? category[0] : category;

  return (
    <ShopCatalog
      key={initialCategory ?? "all"}
      initialView="grid"
      sidebar
      initialCategory={initialCategory}
    />
  );
}

export default function ShopPage({ searchParams }: ShopPageProps) {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="SHOP" />
        <Suspense
          fallback={<p className="section-padding text-center">Loading menu...</p>}
        >
          <ShopCatalogWithCategory searchParams={searchParams} />
        </Suspense>
        <InstagramStrip />
      </main>
      <InnerPageFooter />
    </>
  );
}