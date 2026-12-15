import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import WishlistContent from "@/components/shop/WishlistContent";

export default function WishlistPage() {
  return (
    <>
      <InnerPageInteractions />
      <main>
        <PageBreadcrumb title="wishlist" />
        <WishlistContent />
        <InstagramStrip />
      </main>
      <InnerPageFooter />
    </>
  );
}
