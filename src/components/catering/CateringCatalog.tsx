"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import NiceSelect, {
    type NiceSelectOption,
} from "@/components/inner-pages/NiceSelect";
import ShopFiltersSidebar from "@/components/shop/ShopFiltersSidebar";
import type {
    CatalogProduct,
    ShopBrand,
    ShopCategory,
    ShopProduct,
} from "@/components/shop/products";
import { useShop } from "@/components/shop/ShopProvider";
import cateringMenu from "@/data/catering-menu.json";
import ProductCardCatering from "../shop/ProductCardCatering";

const ITEMS_PER_LOAD = 12;

const sortOptions: NiceSelectOption[] = [
    { label: "Default sorting", value: "default" },
    { label: "Price: low to high", value: "price-low" },
    { label: "Price: high to low", value: "price-high" },
    { label: "Sort by latest", value: "latest" },
];

type CateringVariant = {
    sku?: string;
    key: string;
    label: string;
    price: number;
    formatted_price?: string;
    unit_type?: string;
    serves_min?: number;
    serves_max?: number;
    min_order_qty?: number;
};

type CateringCatalogProduct = CatalogProduct & {
    slug: string;
    sku: string;
    spiceLevel: string;
    dietaryTags: string[];
    allergens: string[];
    isSignature: boolean;
    pricingModel: string;
    cateringVariants: CateringVariant[];
};

export type CateringCatalogProps = {
    initialView?: "grid" | "list";
    sidebar?: boolean;
    initialCategory?: string;
};

function formatVariantPrice(variant: CateringVariant): string {
    if (variant.formatted_price) return variant.formatted_price;
    const numericPrice = Number(variant.price);
    return Number.isFinite(numericPrice) ? `$${numericPrice.toFixed(2)}` : "$0.00";
}

function buildCateringData(): {
    products: CateringCatalogProduct[];
    categories: ShopCategory[];
    brands: ShopBrand[];
} {
    const categories: ShopCategory[] = cateringMenu.categories.map((cat) => ({
        id: cat.slug,
        slug: cat.slug,
        name: cat.name,
        description: cat.description,
    }));

    const brandMap = new Map<string, ShopBrand>();

    const products: CateringCatalogProduct[] = cateringMenu.categories.flatMap(
        (cat) =>
            cat.items.map((item) => {
                const variants = (item.variants ?? []) as CateringVariant[];
                const defaultVariant =
                    variants.find((v) => v.key === "small_tray") ??
                    variants[variants.length - 1] ??
                    variants[0];
                const minPrice = variants.reduce(
                    (min, v) => (v.price < min ? v.price : min),
                    variants[0]?.price ?? 0,
                );
                const image =
                    item.image_url ??
                    (cat.slug === "biryani-and-rice"
                        ? "/assets/img/food/biryani.jpg"
                        : cat.slug === "curry"
                            ? "/assets/img/food/curry.jpg"
                            : "/assets/img/food/kabab.jpg");

                const proteinKey = item.protein_type.toLowerCase();
                if (!brandMap.has(proteinKey)) {
                    brandMap.set(proteinKey, {
                        id: proteinKey,
                        slug: proteinKey,
                        name:
                            proteinKey === "vegetarian"
                                ? "Vegetarian / Lentils"
                                : `${item.protein_type.charAt(0).toUpperCase()}${item.protein_type.slice(1)}`,
                    });
                }

                const record: CateringCatalogProduct = {
                    id: item.id,
                    slug: item.slug,
                    sku: item.sku,
                    name: item.name,
                    description: item.description,
                    category: cat.name,
                    categoryId: cat.slug,
                    brandId: proteinKey,
                    price: defaultVariant?.price ?? minPrice,
                    image,
                    gridImage: image,
                    listImage: image,
                    brandName:
                        proteinKey === "vegetarian"
                            ? "Vegetarian / Lentils"
                            : `${item.protein_type.charAt(0).toUpperCase()}${item.protein_type.slice(1)}`,
                    officialUrl: `/catering/${item.slug}`,
                    featured: Boolean(item.is_popular),
                    available: Boolean(item.available),
                    variants: [],
                    tags: [
                        cat.name,
                        item.spice_level.replace("_", " "),
                        ...item.dietary_tags.map((t) => t.replace("_", " ")),
                    ],
                    spiceLevel: item.spice_level,
                    dietaryTags: item.dietary_tags,
                    allergens: item.allergens,
                    isSignature: Boolean(item.is_signature),
                    pricingModel: cat.pricing_model,
                    cateringVariants: variants,
                };

                return record;
            }),
    );

    return {
        products,
        categories,
        brands: Array.from(brandMap.values()),
    };
}

function matchesSearch(
    product: CateringCatalogProduct,
    query: string,
    brands: ShopBrand[],
) {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return true;

    const haystack = [
        product.name,
        product.description,
        product.category,
        product.sku,
        brands.find((b) => b.id === product.brandId)?.name ?? "",
        ...(product.tags ?? []),
        ...product.cateringVariants.map((v) => v.label),
    ]
        .join(" ")
        .toLowerCase();

    return haystack.includes(trimmed);
}

export default function CateringCatalog({
    initialView = "grid",
    sidebar = true,
    initialCategory,
}: CateringCatalogProps) {
    const { products: allProducts, categories, brands } = useMemo(
        () => buildCateringData(),
        [],
    );
    const { addToCart } = useShop();

    const [view, setView] = useState<"grid" | "list">(initialView);
    const [searchText, setSearchText] = useState("");
    const [query, setQuery] = useState("");
    const [sort, setSort] = useState("default");
    const [selectedCategories, setSelectedCategories] = useState<string[]>(
        initialCategory ? [initialCategory] : [],
    );
    const [categoryFilterApplied, setCategoryFilterApplied] = useState(
        Boolean(initialCategory),
    );
    const [selectedBrands, setSelectedBrands] = useState<string[]>([]);

    const computedMaxPrice = useMemo(() => {
        const max = allProducts.reduce(
            (acc, item) => (item.price != null && item.price > acc ? item.price : acc),
            150,
        );
        return Math.ceil(max);
    }, [allProducts]);

    const [priceMin, setPriceMin] = useState(0);
    const [priceMax, setPriceMax] = useState(computedMaxPrice);
    const [priceFilterApplied, setPriceFilterApplied] = useState(false);

    const [selectedVariantByItem, setSelectedVariantByItem] = useState<
        Record<string, string>
    >({});

    const [visibleState, setVisibleState] = useState({
        filterKey: "",
        limit: ITEMS_PER_LOAD,
    });
    const loadMoreRef = useRef<HTMLDivElement | null>(null);

    const filterKey = JSON.stringify([
        view,
        query,
        sort,
        categoryFilterApplied,
        selectedCategories,
        selectedBrands,
        priceFilterApplied,
        priceMin,
        priceMax,
    ]);

    const visibleLimit =
        visibleState.filterKey === filterKey ? visibleState.limit : ITEMS_PER_LOAD;

    const toggleCategory = (categoryId: string) => {
        setCategoryFilterApplied(true);
        setSelectedCategories((current) =>
            current.includes(categoryId)
                ? current.filter((v) => v !== categoryId)
                : [...current, categoryId],
        );
    };

    const toggleBrand = (brandId: string) => {
        setSelectedBrands((current) =>
            current.includes(brandId)
                ? current.filter((v) => v !== brandId)
                : [...current, brandId],
        );
    };

    const filteredProducts = useMemo(() => {
        const filtered = allProducts.filter((product) => {
            const catMatch =
                !categoryFilterApplied ||
                selectedCategories.length === 0 ||
                selectedCategories.includes(product.categoryId);
            const brandMatch =
                selectedBrands.length === 0 ||
                selectedBrands.includes(product.brandId);
            const priceMatch =
                !priceFilterApplied ||
                (product.price != null &&
                    product.price >= priceMin &&
                    product.price <= priceMax);

            return (
                matchesSearch(product, query, brands) &&
                catMatch &&
                brandMatch &&
                priceMatch
            );
        });

        if (sort === "price-low") {
            return [...filtered].sort(
                (a, b) => (a.price ?? Infinity) - (b.price ?? Infinity),
            );
        }
        if (sort === "price-high") {
            return [...filtered].sort(
                (a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity),
            );
        }
        return sort === "latest" ? [...filtered].reverse() : filtered;
    }, [
        allProducts,
        brands,
        categoryFilterApplied,
        selectedCategories,
        selectedBrands,
        priceFilterApplied,
        priceMin,
        priceMax,
        query,
        sort,
    ]);

    const displayedProducts = filteredProducts.slice(0, visibleLimit);
    const hasMore = visibleLimit < filteredProducts.length;

    useEffect(() => {
        const sentinel = loadMoreRef.current;
        if (!sentinel || !hasMore) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0]?.isIntersecting) {
                    setVisibleState({
                        filterKey,
                        limit: visibleLimit + ITEMS_PER_LOAD,
                    });
                }
            },
            { rootMargin: "200px" },
        );

        observer.observe(sentinel);
        return () => observer.disconnect();
    }, [hasMore, visibleLimit, filterKey]);

    const handleSearch = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setQuery(searchText.trim());
    };

    const clearAllFilters = () => {
        setSearchText("");
        setQuery("");
        setSelectedCategories([]);
        setCategoryFilterApplied(false);
        setSelectedBrands([]);
        setPriceFilterApplied(false);
        setPriceMin(0);
        setPriceMax(computedMaxPrice);
        setSort("default");
    };

    const hasActiveFilters =
        Boolean(query) ||
        (categoryFilterApplied && selectedCategories.length > 0) ||
        selectedBrands.length > 0 ||
        priceFilterApplied;

    const handleAddVariantToCart = (product: CateringCatalogProduct) => {
        const chosenKey =
            selectedVariantByItem[product.id] ?? product.cateringVariants[0]?.key;
        const variant =
            product.cateringVariants.find((v) => v.key === chosenKey) ??
            product.cateringVariants[0];
        if (!variant) return;

        const cartProduct: ShopProduct = {
            id: `${product.id}-${variant.key}`,
            name: `${product.name} (${variant.label})`,
            price: variant.price,
            image: product.image,
        };

        void addToCart(cartProduct, 1);
    };

    return (
        <section className="food-category-section-4 section-padding fix kbh-shop-section">
            <style jsx>{`
        .kbh-shop-section {
          background-color: #f9f8f6;
        }
        .kbh-shop-container {
          max-width: 1320px;
          margin: 0 auto;
          padding: 0 20px;
        }
        .kbh-toolbar {
          background: #ffffff;
          border-radius: 16px;
          border: 1px solid #eceae4;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
          padding: 16px 20px;
          margin-bottom: 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }
        .kbh-search-form {
          position: relative;
          width: 100%;
          max-width: 380px;
        }
        .kbh-search-input {
          width: 100%;
          padding: 10px 16px 10px 42px;
          border-radius: 999px;
          border: 1px solid #e5e7eb;
          background: #f9fafb;
          font-size: 14px;
          outline: none;
        }
        .kbh-search-input:focus {
          border-color: #e64103;
          background: #ffffff;
        }
        .kbh-search-btn {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          background: transparent;
          border: none;
          color: #6b7280;
          cursor: pointer;
          padding: 4px;
        }
        .kbh-toolbar-right {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }
        .kbh-showing-text {
          margin: 0;
          font-size: 14px;
          color: #6b7280;
          white-space: nowrap;
        }
        .kbh-view-toggle {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 4px;
          border-radius: 10px;
          border: 1px solid #e5e7eb;
          background: #f9fafb;
        }
        .kbh-view-btn {
          width: 34px;
          height: 34px;
          border-radius: 8px;
          border: none;
          background: transparent;
          color: #6b7280;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }
        .kbh-view-btn.active {
          background: #e64103;
          color: #ffffff;
        }
        .kbh-cat-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 28px;
        }
        .kbh-cat-pill {
          padding: 8px 16px;
          border-radius: 999px;
          border: 1px solid #e5e7eb;
          background: #ffffff;
          color: #374151;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
        }
        .kbh-cat-pill.active {
          background: #e64103;
          border-color: #e64103;
          color: #ffffff;
        }
        .kbh-shop-layout {
          display: flex;
          align-items: flex-start;
          gap: 28px;
        }
        .kbh-shop-sidebar {
          width: 27%;
          flex-shrink: 0;
        }
        .kbh-shop-main {
          flex: 1;
          min-width: 0;
        }
        .kbh-shop-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
        }
        .kbh-shop-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .kbh-catering-card-wrap {
          display: flex;
          flex-direction: column;
          height: 100%;
          background: #ffffff;
          border-radius: 16px;
          border: 1px solid #eceae4;
          overflow: hidden;
        }
        .kbh-variant-bar {
          padding: 14px;
          border-top: 1px solid #efede8;
          background: linear-gradient(180deg, #ffffff 0%, #faf9f6 100%);
          margin-top: auto;
          display: flex;
          flex-direction: column;
          gap: 11px;
        }
        .kbh-variant-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }
        .kbh-variant-heading strong {
          color: #374151;
          font-size: 11px;
          font-weight: 800;
        }
        .kbh-variant-heading span {
          color: #9297a1;
          font-size: 10px;
          font-weight: 600;
        }
        .kbh-variant-options {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 7px;
        }
        .kbh-variant-option {
          position: relative;
          display: flex;
          min-width: 0;
          min-height: 70px;
          flex-direction: column;
          align-items: flex-start;
          justify-content: center;
          gap: 4px;
          padding: 8px 7px;
          overflow: hidden;
          border: 1px solid #e8e6e1;
          border-radius: 12px;
          background: #ffffff;
          color: #374151;
          cursor: pointer;
          text-align: left;
          transition: border-color 160ms ease, background 160ms ease,
            box-shadow 160ms ease, transform 160ms ease;
        }
        .kbh-variant-option:hover {
          transform: translateY(-1px);
          border-color: #f0ad91;
          box-shadow: 0 5px 12px rgba(230, 65, 3, 0.07);
        }
        .kbh-variant-option.active {
          border-color: #e64103;
          background: #fff5ef;
          box-shadow: inset 0 0 0 1px rgba(230, 65, 3, 0.08);
        }
        .kbh-variant-option:focus-visible {
          outline: 2px solid #e64103;
          outline-offset: 2px;
        }
        .kbh-variant-option-label {
          display: block;
          max-width: 100%;
          overflow: hidden;
          color: #303440;
          font-size: 9.5px;
          font-weight: 800;
          line-height: 1.1;
          overflow-wrap: anywhere;
        }
        .kbh-variant-option.active .kbh-variant-option-label {
          color: #c93802;
        }
        .kbh-variant-option-serves {
          display: block;
          max-width: 100%;
          overflow: hidden;
          color: #9297a1;
          font-size: 8.5px;
          line-height: 1.2;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .kbh-variant-option-price {
          display: block;
          color: #1c8b49;
          font-size: 12px;
          font-weight: 850;
          line-height: 1.2;
        }
        .kbh-variant-option.active .kbh-variant-option-price {
          color: #e64103;
        }
        .kbh-card-footer-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }
        .kbh-card-details-link {
          display: inline-flex;
          min-height: 36px;
          align-items: center;
          color: #4b5563;
          font-size: 12px;
          font-weight: 750;
          text-decoration: none;
          transition: color 150ms ease;
        }
        .kbh-card-details-link:hover {
          color: #e64103;
        }
        .kbh-add-variant-btn {
          display: inline-flex;
          min-height: 38px;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 0 13px;
          border: 0;
          border-radius: 10px;
          background: #e64103;
          box-shadow: 0 5px 12px rgba(230, 65, 3, 0.17);
          color: #ffffff;
          font-size: 11px;
          font-weight: 800;
          cursor: pointer;
          transition: transform 150ms ease, background 150ms ease,
            box-shadow 150ms ease;
        }
        .kbh-add-variant-btn:hover {
          transform: translateY(-1px);
          background: #c93802;
          box-shadow: 0 7px 16px rgba(230, 65, 3, 0.22);
        }
        @media (max-width: 380px) {
          .kbh-variant-bar {
            padding: 11px;
          }
          .kbh-variant-options {
            gap: 5px;
          }
          .kbh-variant-option {
            padding: 8px 7px;
          }
          .kbh-add-variant-btn {
            padding: 0 10px;
          }
        }
        .kbh-empty-box {
          grid-column: 1 / -1;
          text-align: center;
          padding: 56px 24px;
          background: #ffffff;
          border-radius: 18px;
          border: 1px solid #eceae4;
        }
        .kbh-clear-btn {
          margin-top: 18px;
          padding: 10px 24px;
          border-radius: 999px;
          border: none;
          background: #e64103;
          color: #ffffff;
          font-weight: 600;
          cursor: pointer;
        }
        @media (max-width: 1024px) {
          .kbh-shop-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 991px) {
          .kbh-shop-layout {
            flex-direction: column;
          }
          .kbh-shop-sidebar {
            width: 100%;
          }
        }
        @media (max-width: 575px) {
          .kbh-shop-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }
      `}</style>

            <div className="kbh-shop-container">
                <div
                    className="kbh-cat-pills"
                    role="tablist"
                    aria-label="Catering categories"
                >
                    <button
                        type="button"
                        onClick={() => {
                            setSelectedCategories([]);
                            setCategoryFilterApplied(false);
                        }}
                        className={`kbh-cat-pill${!categoryFilterApplied || selectedCategories.length === 0
                            ? " active"
                            : ""
                            }`}
                    >
                        All Catering ({allProducts.length})
                    </button>
                    {cateringMenu.categories.map((cat) => {
                        const active =
                            categoryFilterApplied && selectedCategories.includes(cat.slug);
                        return (
                            <button
                                key={cat.slug}
                                type="button"
                                onClick={() => {
                                    setCategoryFilterApplied(true);
                                    setSelectedCategories([cat.slug]);
                                }}
                                className={`kbh-cat-pill${active ? " active" : ""}`}
                            >
                                {cat.name} ({cat.item_count})
                            </button>
                        );
                    })}
                </div>

                <div className="kbh-toolbar">
                    <form onSubmit={handleSearch} className="kbh-search-form">
                        <input
                            type="text"
                            placeholder="Search catering trays or kababs..."
                            value={searchText}
                            onChange={(event) => {
                                const nextVal = event.target.value;
                                setSearchText(nextVal);
                                if (!nextVal.trim()) setQuery("");
                            }}
                            aria-label="Search catering items"
                            className="kbh-search-input"
                        />
                        <button
                            type="submit"
                            aria-label="Search"
                            className="kbh-search-btn"
                        >
                            <i className="fa-regular fa-magnifying-glass" />
                        </button>
                    </form>

                    <div className="kbh-toolbar-right">
                        <p className="kbh-showing-text">
                            {hasActiveFilters
                                ? `Showing ${displayedProducts.length} of ${filteredProducts.length} matching items`
                                : `Showing ${displayedProducts.length} of ${allProducts.length} catering items`}
                        </p>

                        <div className="kbh-view-toggle">
                            <button
                                type="button"
                                aria-label="Grid view"
                                onClick={() => setView("grid")}
                                className={`kbh-view-btn${view === "grid" ? " active" : ""}`}
                            >
                                <i className="fa-solid fa-grid" />
                            </button>
                            <button
                                type="button"
                                aria-label="List view"
                                onClick={() => setView("list")}
                                className={`kbh-view-btn${view === "list" ? " active" : ""}`}
                            >
                                <i className="fa-solid fa-list" />
                            </button>
                        </div>

                        <div style={{ minWidth: "160px" }}>
                            <NiceSelect
                                name="catering-sort"
                                options={sortOptions}
                                defaultValue={sort}
                                onValueChange={setSort}
                            />
                        </div>
                    </div>
                </div>

                <div className="kbh-shop-layout">
                    {sidebar && (
                        <aside className="kbh-shop-sidebar">
                            <ShopFiltersSidebar
                                selectedCategories={selectedCategories}
                                onCategoryToggle={toggleCategory}
                                selectedBrands={selectedBrands}
                                onBrandToggle={toggleBrand}
                                categories={categories}
                                brands={brands}
                                featuredProduct={allProducts[0]}
                                priceMin={priceMin}
                                priceMax={priceMax}
                                onPriceMinChange={setPriceMin}
                                onPriceMaxChange={setPriceMax}
                                onPriceApply={() => setPriceFilterApplied(true)}
                            />
                        </aside>
                    )}

                    <div className="kbh-shop-main">
                        <div className={view === "grid" ? "kbh-shop-grid" : "kbh-shop-list"}>
                            {displayedProducts.length > 0 ? (
                                displayedProducts.map((product) => {
                                    const activeVariantKey =
                                        selectedVariantByItem[product.id] ??
                                        product.cateringVariants[0]?.key;
                                    const activeVariant =
                                        product.cateringVariants.find(
                                            (v) => v.key === activeVariantKey,
                                        ) ?? product.cateringVariants[0];

                                    const cardProduct: CatalogProduct = {
                                        ...product,
                                        price: activeVariant?.price ?? product.price,
                                    };

                                    return (
                                        <div key={product.id} className="kbh-catering-card-wrap">
                                            <ProductCardCatering
                                                product={cardProduct}
                                                list={view === "list"}
                                                href={`/catering/${product.slug}`}
                                            />

                                            <div className="kbh-variant-bar">
                                                <div className="kbh-variant-heading">
                                                    <strong>Choose tray size</strong>
                                                    <span>{product.cateringVariants.length} options</span>
                                                </div>

                                                <div
                                                    className="kbh-variant-options"
                                                    role="group"
                                                    aria-label={`${product.name} tray sizes`}
                                                >
                                                    {product.cateringVariants.map((variant, idx) => {
                                                        const servesLabel =
                                                            "serves_min" in variant && "serves_max" in variant
                                                                ? `${variant.serves_min}–${variant.serves_max} guests`
                                                                : variant.min_order_qty
                                                                    ? `Min. ${variant.min_order_qty} pcs`
                                                                    : "Per piece";

                                                        return (
                                                            <button
                                                                key={
                                                                    variant.sku ??
                                                                    `${product.id}-${variant.key}-${idx}`
                                                                }
                                                                type="button"
                                                                onClick={() =>
                                                                    setSelectedVariantByItem((prev) => ({
                                                                        ...prev,
                                                                        [product.id]: variant.key,
                                                                    }))
                                                                }
                                                                className={`kbh-variant-option${activeVariant?.key === variant.key ? " active" : ""
                                                                    }`}
                                                                aria-pressed={activeVariant?.key === variant.key}
                                                                aria-label={`${variant.label}, ${formatVariantPrice(variant)}, ${servesLabel}`}
                                                            >
                                                                <span className="kbh-variant-option-label">
                                                                    {variant.label}
                                                                </span>
                                                                <span className="kbh-variant-option-serves">
                                                                    {servesLabel}
                                                                </span>
                                                                <span className="kbh-variant-option-price">
                                                                    {formatVariantPrice(variant)}
                                                                </span>
                                                            </button>
                                                        );
                                                    })}
                                                </div>

                                                <div className="kbh-card-footer-row">
                                                    <Link
                                                        href={`/catering/${product.slug}`}
                                                        className="kbh-card-details-link"
                                                    >
                                                        Details <span aria-hidden="true">→</span>
                                                    </Link>

                                                    <button
                                                        type="button"
                                                        onClick={() => handleAddVariantToCart(product)}
                                                        className="kbh-add-variant-btn"
                                                    >
                                                        <i className="fa-solid fa-plus" aria-hidden="true" />
                                                        Add {activeVariant?.label ?? "Tray"}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="kbh-empty-box">
                                    <h4
                                        style={{
                                            fontSize: "20px",
                                            fontWeight: 700,
                                            marginBottom: "8px",
                                        }}
                                    >
                                        No catering items found
                                    </h4>
                                    <p style={{ color: "#6b7280", margin: 0 }}>
                                        Try adjusting your category, protein, price, or search filter.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={clearAllFilters}
                                        className="kbh-clear-btn"
                                    >
                                        Clear Filters
                                    </button>
                                </div>
                            )}
                        </div>

                        {hasMore && (
                            <div
                                ref={loadMoreRef}
                                style={{
                                    width: "100%",
                                    padding: "32px 0",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: "#6b7280",
                                    fontSize: "14px",
                                }}
                            >
                                Scroll to load more catering items...
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}