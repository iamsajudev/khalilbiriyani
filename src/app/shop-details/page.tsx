import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import ProductDetails from "@/components/shop/ProductDetails";
import SimilarProducts from "@/components/shop/SimilarProducts";

export default function ShopDetailsPage() {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="SHOP DETAILS" />
        <ProductDetails />
        <SimilarProducts />
        <InstagramStrip />
      </main>
      <InnerPageFooter />
    </>
  );
}
