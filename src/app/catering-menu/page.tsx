import type { Metadata } from "next";
import CateringMenuClient from "@/components/catering/CateringMenuClient";
import InnerPageFooter from "@/components/inner-pages/InnerPageFooter";
import { DEFAULT_CATERING_MENU } from "@/lib/catering-menu";
import cateringMenu from "@/data/catering-menu.json";

const detailSlugsByName = cateringMenu.categories.reduce<Record<string, string>>(
    (slugs, category) => {
        category.items.forEach((item) => {
            slugs[item.name.trim().toLowerCase()] = item.slug;
        });
        return slugs;
    },
    {},
);

detailSlugsByName["chilli chicken biryani"] =
    detailSlugsByName["chili chicken biryani"];

export const metadata: Metadata = {
    title: "Catering Menu | Khalil Biryani Jamaica",
    description:
        "Explore full, medium, and small tray catering packages, biryanis, curries, and kababs.",
};

export default function CateringMenuPage() {
    return (
        <>
            <CateringMenuClient
                initialData={DEFAULT_CATERING_MENU}
                detailSlugsByName={detailSlugsByName}
            />
            <InnerPageFooter />
        </>
    );
}