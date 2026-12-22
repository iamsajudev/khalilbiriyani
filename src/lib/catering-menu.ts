export type TraySizeKey = "full" | "medium" | "half";

export type CateringTrayItem = {
    id: string;
    name: string;
    description?: string;
    badge?: string;
    image?: string;
    prices: {
        full?: number | null;
        medium?: number | null;
        half?: number | null;
    };
};

export type CateringSingleItem = {
    id: string;
    name: string;
    description?: string;
    unitLabel?: string;
    price: number;
    image?: string;
};

export type CateringMenuSection = {
    id: string;
    slug: string;
    title: string;
    subtitle?: string;
    layout: "tray-matrix" | "cards";
    image?: string;
    secondaryImage?: string;
    imagePosition?: "left" | "right";
    trayItems: CateringTrayItem[];
    singleItems: CateringSingleItem[];
};

export type CateringMenuData = {
    brandName: string;
    heading: string;
    subheading: string;
    pdfUrl: string;
    pdfName: string;
    driveUrl?: string;
    updatedAt?: string;
    trayIcons?: {
        full?: string;
        medium?: string;
        half?: string;
    };
    sections: CateringMenuSection[];
};

function toNumberOrNull(value: unknown): number | null {
    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (typeof value === "string" && value.trim() !== "") {
        const cleaned = Number(value.replace(/[^0-9.-]/g, ""));
        return Number.isFinite(cleaned) ? cleaned : null;
    }
    return null;
}

function slugify(input: string): string {
    return input
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

export function formatMoney(amount?: number | null): string {
    if (amount === null || amount === undefined || !Number.isFinite(amount)) {
        return "—";
    }
    return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
}

export function normalizeCateringMenuJson(raw: unknown): CateringMenuData {
    const root = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
    const rawSections = Array.isArray(root.sections)
        ? root.sections
        : Array.isArray(root.categories)
            ? root.categories
            : Array.isArray(root.menus)
                ? root.menus
                : [];

    const sections: CateringMenuSection[] = rawSections.map((sec, sIdx) => {
        const s = (sec && typeof sec === "object" ? sec : {}) as Record<string, unknown>;
        const title = String(s.title ?? s.name ?? s.category ?? `Package ${sIdx + 1}`);
        const rawItems = Array.isArray(s.items)
            ? s.items
            : Array.isArray(s.dishes)
                ? s.dishes
                : [];

        const trayItems: CateringTrayItem[] = [];
        const singleItems: CateringSingleItem[] = [];

        rawItems.forEach((item, iIdx) => {
            const it = (item && typeof item === "object" ? item : {}) as Record<string, unknown>;
            const trays = (it.trays && typeof it.trays === "object" ? it.trays : {}) as Record<
                string,
                unknown
            >;
            const prices = (it.prices && typeof it.prices === "object" ? it.prices : {}) as Record<
                string,
                unknown
            >;

            const full = toNumberOrNull(
                it.full_tray ?? it.fullTray ?? trays.full ?? prices.full,
            );
            const medium = toNumberOrNull(
                it.medium_tray ?? it.mediumTray ?? trays.medium ?? prices.medium,
            );
            const half = toNumberOrNull(
                it.small_tray ??
                    it.smallTray ??
                    it.half_tray ??
                    it.halfTray ??
                    trays.small ??
                    trays.half ??
                    prices.small ??
                    prices.half,
            );

            const hasTrayPricing = full !== null || medium !== null || half !== null;
            const id = String(it.id ?? it.slug ?? `${slugify(title)}-${iIdx}`);
            const name = String(it.name ?? it.title ?? "Dish");
            const description =
                typeof it.description === "string" ? it.description : undefined;
            const image =
                typeof it.image === "string"
                    ? it.image
                    : typeof it.image_url === "string"
                        ? it.image_url
                        : undefined;

            if (hasTrayPricing) {
                trayItems.push({
                    id,
                    name,
                    description,
                    badge: typeof it.badge === "string" ? it.badge : undefined,
                    image,
                    prices: { full, medium, half },
                });
            } else {
                const unitPrice = toNumberOrNull(it.price ?? it.unit_price ?? it.amount) ?? 0;
                singleItems.push({
                    id,
                    name,
                    description,
                    unitLabel:
                        typeof it.unit === "string"
                            ? it.unit
                            : typeof it.unit_label === "string"
                                ? it.unit_label
                                : "each",
                    price: unitPrice,
                    image,
                });
            }
        });

        const explicitLayout = s.layout;
        const layout: "tray-matrix" | "cards" =
            explicitLayout === "cards" || (trayItems.length === 0 && singleItems.length > 0)
                ? "cards"
                : "tray-matrix";

        return {
            id: String(s.id ?? slugify(title) ?? `sec-${sIdx}`),
            slug: String(s.slug ?? slugify(title) ?? `sec-${sIdx}`),
            title,
            subtitle: typeof s.subtitle === "string" ? s.subtitle : undefined,
            layout,
            image: typeof s.image === "string" ? s.image : undefined,
            secondaryImage:
                typeof s.secondaryImage === "string"
                    ? s.secondaryImage
                    : typeof s.secondary_image === "string"
                        ? s.secondary_image
                        : undefined,
            imagePosition: s.imagePosition === "right" ? "right" : "left",
            trayItems,
            singleItems,
        };
    });

    const rawIcons = (root.trayIcons && typeof root.trayIcons === "object"
        ? root.trayIcons
        : {}) as Record<string, unknown>;

    return {
        brandName: String(root.brandName ?? root.brand_name ?? "Khalil Biryani Jamaica"),
        heading: String(root.heading ?? "Catering Menu"),
        subheading: String(
            root.subheading ??
            "From intimate gatherings to grand celebrations, let Khalil Biryani House bring authentic trays, biryanis & starters to your table.",
        ),
        pdfUrl: String(root.pdfUrl ?? root.pdf_url ?? "/Khalil_Biryani_Catering_Menu.pdf"),
        pdfName: String(root.pdfName ?? root.pdf_name ?? "Khalil_Biryani_Catering_Menu.pdf"),
        driveUrl: typeof root.driveUrl === "string" ? root.driveUrl : undefined,
        updatedAt: typeof root.updatedAt === "string" ? root.updatedAt : undefined,
        trayIcons: {
            full: typeof rawIcons.full === "string" ? rawIcons.full : undefined,
            medium: typeof rawIcons.medium === "string" ? rawIcons.medium : undefined,
            half: typeof rawIcons.half === "string" ? rawIcons.half : undefined,
        },
        sections,
    };
}

export const DEFAULT_CATERING_MENU: CateringMenuData = {
    brandName: "Khalil Biryani Jamaica",
    heading: "Catering Menu",
    subheading:
        "From intimate gatherings to grand celebrations, let Khalil Biryani House bring authentic trays, biryanis & starters to your table.",
    pdfUrl: "/Khalil_Biryani_Catering_Menu.pdf",
    pdfName: "Khalil_Biryani_Catering_Menu.pdf",
    sections: [
        {
            id: "curry",
            slug: "curry",
            title: "Curry",
            subtitle: "Full, medium, and small catering trays prepared fresh to order",
            layout: "tray-matrix",
            image: "/category/Curries & Bhuna-Photoroom.png",
            secondaryImage: "/Curries & Bhuna-Photoroom.png",
            imagePosition: "left",
            trayItems: [
                { id: "beef-curry", name: "Beef Curry", prices: { full: 170, medium: 140, half: 85 } },
                { id: "beef-bhuna", name: "Beef Bhuna", prices: { full: 170, medium: 140, half: 85 } },
                { id: "goat-curry", name: "Goat Curry", prices: { full: 200, medium: 170, half: 100 } },
                { id: "baby-goat-bhuna", name: "Baby Goat Bhuna", prices: { full: 210, medium: 180, half: 110 } },
                { id: "baby-goat-korma", name: "Baby Goat Korma", prices: { full: 300, medium: 220, half: 110 } },
                { id: "goat-rezala", name: "Goat Rezala", badge: "Chef Pick", prices: { full: 300, medium: 220, half: 150 } },
                { id: "chicken-curry", name: "Chicken Curry", prices: { full: 130, medium: 100, half: 70 } },
                { id: "chicken-korma", name: "Chicken Korma", prices: { full: 140, medium: 110, half: 75 } },
                { id: "chicken-tikka-masala", name: "Chicken Tikka Masala", prices: { full: 140, medium: 100, half: 70 } },
                { id: "butter-chicken", name: "Butter Chicken", prices: { full: 140, medium: 100, half: 70 } },
                { id: "mixed-vegetables", name: "Mixed Vegetables", prices: { full: 90, medium: 70, half: 50 } },
                { id: "chana-dall", name: "Chana Dall", prices: { full: 80, medium: 60, half: 45 } },
                { id: "moog-dall", name: "Moog Dall", prices: { full: 90, medium: 70, half: 50 } },
            ],
            singleItems: [],
        },
        {
            id: "biryani-rice",
            slug: "biryani-rice",
            title: "Biryani & Rice",
            subtitle: "Fragrant basmati rice & festive biryanis for weddings and events",
            layout: "tray-matrix",
            image: "/category/khacchi-biriyani-thumbs.jpeg",
            secondaryImage: "/category/khacchi-biriyani-thumbs.jpeg",
            imagePosition: "right",
            trayItems: [
                { id: "polao-rice", name: "Polao Rice", prices: { full: 60, medium: 45, half: 30 } },
                { id: "white-rice", name: "White Rice", prices: { full: 50, medium: 35, half: 25 } },
                { id: "goat-biryani", name: "Goat Biryani", prices: { full: 180, medium: 145, half: 90 } },
                { id: "baby-goat-kachchi-biryani", name: "Baby Goat Kachchi Biryani", badge: "Best Seller", prices: { full: 280, medium: 190, half: 115 } },
                { id: "special-beef-kachchi-biryani", name: "Special Beef Kachchi Biryani", prices: { full: 200, medium: 160, half: 95 } },
                { id: "beef-tehari", name: "Beef Tehari", prices: { full: 150, medium: 110, half: 75 } },
                { id: "beef-biryani", name: "Beef Biryani", prices: { full: 160, medium: 115, half: 80 } },
                { id: "chicken-biryani", name: "Chicken Biryani", prices: { full: 110, medium: 85, half: 60 } },
                { id: "roast-polao", name: "Roast Polao", prices: { full: 140, medium: 100, half: 70 } },
                { id: "chicken-tikka-biryani", name: "Chicken Tikka Biryani", prices: { full: 130, medium: 90, half: 60 } },
                { id: "chilli-chicken-biryani", name: "Chilli Chicken Biryani", prices: { full: 130, medium: 90, half: 60 } },
                { id: "hilsha-polao", name: "Hilsha Polao", prices: { full: 200, medium: 150, half: 90 } },
                { id: "beef-khichuri", name: "Beef Khichuri", prices: { full: 130, medium: 90, half: 70 } },
                { id: "morog-polao", name: "Morog Polao", prices: { full: 150, medium: 130, half: 75 } },
            ],
            singleItems: [],
        },
        {
            id: "kababs-sides",
            slug: "kababs-sides",
            title: "Kababs & Sides",
            subtitle: "Starters, kababs & roasts priced per piece",
            layout: "cards",
            image: "/category/Kebab-&-Grill-Photoroom.png",
            secondaryImage: "/category/Kebab-&-Grill-Photoroom.png",
            imagePosition: "left",
            trayItems: [],
            singleItems: [
                { id: "chicken-shami-kabab", name: "Chicken Shami Kabab", unitLabel: "each", price: 2 },
                { id: "chicken-chapli-kabab", name: "Chicken Chapli Kabab", unitLabel: "each", price: 2 },
                { id: "chicken-shis-kabab", name: "Chicken Shis Kabab", unitLabel: "each", price: 2.5 },
                { id: "beef-jali-kabab", name: "Beef Jali Kabab", unitLabel: "each", price: 3.5 },
                { id: "tuna-fish-kabab", name: "Tuna Fish Kabab", unitLabel: "each", price: 2.5 },
                { id: "chicken-roast-whole-leg", name: "Chicken Roast (Whole Leg) Live Chicken", unitLabel: "each", price: 5 },
                { id: "chicken-roast-half-cut", name: "Chicken Roast (Half Cut) Live Chicken", unitLabel: "each", price: 3 },
                { id: "vegetables-singara", name: "Vegetables Singara", unitLabel: "each", price: 1.5 },
                { id: "chicken-samosa", name: "Chicken Samosa", unitLabel: "each", price: 2 },
                { id: "vegetables-roll", name: "Vegetables Roll", unitLabel: "each", price: 1.5 },
                { id: "chicken-roll", name: "Chicken Roll", unitLabel: "each", price: 2.5 },
            ],
        },
    ],
};