import { Suspense } from "react";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import ProductDetails from "@/components/shop/ProductDetails";
import SimilarProducts from "@/components/shop/SimilarProducts";

type ShopDetailsPageProps = {
  searchParams: Promise<{ product?: string | string[] }>;
};

async function ProductDetailsWithSearchParams({
  searchParams,
}: ShopDetailsPageProps) {
  const { product } = await searchParams;
  const productId = Array.isArray(product) ? product[0] : product;

  return <ProductDetails productId={productId} />;
}

function ProductDetailsFallback() {
  return (
    <section className="shop-details-section section-padding">
      <div className="container">
        <p role="status">Loading menu item...</p>
      </div>
    </section>
  );
}

export default function ShopDetailsPage({ searchParams }: ShopDetailsPageProps) {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="SHOP DETAILS" />
        <Suspense fallback={<ProductDetailsFallback />}>
          <ProductDetailsWithSearchParams searchParams={searchParams} />
        </Suspense>
        <SimilarProducts />
        <InstagramStrip />
      </main>
      <InnerPageFooter />
    </>
  );
}
