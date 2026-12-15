import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import CartContent from "@/components/shop/CartContent";
import SimilarProducts from "@/components/shop/SimilarProducts";

export default function ShopCartPage() {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="Shop Cart" />
        <CartContent />
        <SimilarProducts />
        <InstagramStrip />
      </main>
      <InnerPageFooter />
    </>
  );
}
