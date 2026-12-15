import { Suspense } from "react";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import InstagramStrip from "@/components/inner-pages/InstagramStrip";
import ProductDetails from "@/components/shop/ProductDetails";
import SimilarProducts from "@/components/shop/SimilarProducts";

type ShopSlugPageProps = {
    params: Promise<{ slug: string }>;
};

async function ProductDetailsBySlug({ params }: ShopSlugPageProps) {
    const { slug } = await params;
    const decodedSlug = decodeURIComponent(slug);
    return <ProductDetails productId={decodedSlug} />;
}

export default function ShopProductSlugPage({ params }: ShopSlugPageProps) {
    return (
        <>
            <InnerPageInteractions />
            <main>
                <PageBreadcrumb title="SHOP DETAILS" />
                <Suspense
                    fallback={
                        <section className="shop-details-section section-padding">
                            <div className="container">
                                <p role="status">Loading menu item...</p>
                            </div>
                        </section>
                    }
                >
                    <ProductDetailsBySlug params={params} />
                </Suspense>
                <SimilarProducts />
                <InstagramStrip />
            </main>
            <InnerPageFooter />
        </>
    );
}