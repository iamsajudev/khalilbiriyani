import { Suspense } from "react";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import ShopCatalog from "@/components/shop/ShopCatalog";

type MenuPageProps = {
  searchParams: Promise<{ category?: string | string[] }>;
};

async function MenuCatalogWithCategory({
  searchParams,
}: MenuPageProps) {
  const { category } = await searchParams;
  const initialCategory = Array.isArray(category) ? category[0] : category;
  return (
    <ShopCatalog
      key={initialCategory ?? ""}
      initialCategory={initialCategory}
    />
  );
}

export default function MenuPage({ searchParams }: MenuPageProps) {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="OUR MENU" />
        <Suspense fallback={<p className="section-padding text-center">Loading menu...</p>}>
          <MenuCatalogWithCategory searchParams={searchParams} />
        </Suspense>
      </main>
      <InnerPageFooter />
    </>
  );
}
