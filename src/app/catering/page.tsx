import { Suspense } from "react";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import CateringCatalog from "@/components/catering/CateringCatalog";
import CateringLoading from "@/components/catering/CateringLoading";

type CateringPageProps = {
  searchParams?: Promise<{ category?: string | string[] }>;
};

async function CateringCatalogWithCategory({ searchParams }: CateringPageProps) {
  const resolved = searchParams ? await searchParams : undefined;
  const rawCategory = resolved?.category;
  const initialCategory = Array.isArray(rawCategory) ? rawCategory[0] : rawCategory;

  return (
    <CateringCatalog
      key={initialCategory ?? "all"}
      initialCategory={initialCategory}
      sidebar
    />
  );
}

export default function CateringPage({ searchParams }: CateringPageProps) {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="CATERING MENU" />
        <Suspense
          fallback={<CateringLoading />}
        >
          <CateringCatalogWithCategory searchParams={searchParams} />
        </Suspense>
      </main>
      <InnerPageFooter />
    </>
  );
}