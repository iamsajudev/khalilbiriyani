import { Suspense } from "react";
import { notFound } from "next/navigation";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import InnerPageInteractions from "@/components/inner-pages/InnerPageInteractions";
import CateringDetailView from "@/components/catering/CateringDetailView";
import cateringMenu from "@/data/catering-menu.json";

type CateringMenuItem =
    (typeof cateringMenu.categories)[number]["items"][number];

type CateringMenuEntry = CateringMenuItem & {
    categoryName: string;
    categorySlug: string;
    pricingModel: string;
};

function getAllItems(): CateringMenuEntry[] {
    return cateringMenu.categories.flatMap((category) =>
        category.items.map((item) => ({
            ...item,
            categoryName: category.name,
            categorySlug: category.slug,
            pricingModel: category.pricing_model,
        })),
    );
}

export function generateStaticParams() {
    return getAllItems().map((item) => ({ slug: item.slug }));
}

async function CateringDetailContent({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const allItems = getAllItems();
    const item = allItems.find((entry) => entry.slug === slug);

    if (!item) {
        notFound();
    }

    const recommendedPairings =
        "recommended_pairings" in item &&
        Array.isArray(item.recommended_pairings)
            ? item.recommended_pairings
            : [];
    const pairings = allItems.filter((entry) =>
        recommendedPairings.includes(entry.slug),
    );

    return (
        <>
            <PageBreadcrumb
                title={item.name.toUpperCase()}
                breadcrumbLabel={item.name}
            />
            <CateringDetailView item={item} pairings={pairings} />
        </>
    );
}

export default function CateringSlugPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    return (
        <>
            <InnerPageInteractions />
            <main style={{ backgroundColor: "#f8f7f4", minHeight: "70vh" }}>
                <Suspense
                    fallback={
                        <p className="section-padding text-center" role="status">
                            Loading catering item...
                        </p>
                    }
                >
                    <CateringDetailContent params={params} />
                </Suspense>
            </main>
            <InnerPageFooter />
        </>
    );
}
