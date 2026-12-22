"use client";

import { useState, useEffect, useRef, type FormEvent } from "react";
import NiceSelect, {
  type NiceSelectOption,
} from "@/components/inner-pages/NiceSelect";
import ProductCard from "./ProductCard";
import ShopFiltersSidebar from "./ShopFiltersSidebar";
import {
  mapApiProduct,
  type CatalogProduct,
  type ShopBrand,
  type ShopCategory,
} from "./products";
import { apiRequest, unwrapData } from "@/lib/api";

const ITEMS_PER_LOAD = 10;
const API_PER_PAGE = 50;
const DEFAULT_SORT = "price-high";

const sortOptions: NiceSelectOption[] = [
  { label: "Default sorting", value: "default" },
  { label: "Price: low to high", value: "price-low" },
  { label: "Price: high to low", value: "price-high" },
  { label: "Sort by latest", value: "latest" },
];

type ShopCatalogProps = {
  initialView?: "grid" | "list";
  sidebar?: boolean;
  initialCategory?: string;
};

function extractList(payload: unknown): unknown[] {
  const unwrapped = unwrapData<unknown>(payload);
  if (Array.isArray(unwrapped)) return unwrapped;
  if (unwrapped && typeof unwrapped === "object") {
    const rec = unwrapped as Record<string, unknown>;
    if (Array.isArray(rec.data)) return rec.data;
    if (Array.isArray(rec.products)) return rec.products;
    if (Array.isArray(rec.items)) return rec.items;
  }
  return [];
}

function matchesSearch(
  product: CatalogProduct,
  query: string,
  brands: ShopBrand[],
) {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return true;

  const searchContent = [
    product.name,
    product.description,
    product.category,
    brands.find((brand) => brand.id === product.brandId)?.name ?? "",
    ...(Array.isArray(product.tags) ? product.tags : []),
  ]
    .join(" ")
    .toLowerCase();

  return searchContent.includes(trimmed);
}

function matchesSelectedCategory(
  product: CatalogProduct,
  selectedCategories: string[],
  categories: ShopCategory[],
) {
  if (selectedCategories.length === 0) return true;

  const productRecord = product as unknown as Record<string, unknown>;
  const productSlug = String(productRecord.categorySlug ?? "");
  const productCategoryName = String(product.category ?? "").toLowerCase();

  return selectedCategories.some((selected) => {
    if (product.categoryId === selected || productSlug === selected) {
      return true;
    }
    const matchedCat = categories.find(
      (cat) => cat.id === selected || cat.slug === selected,
    );
    if (!matchedCat) return false;
    return (
      product.categoryId === matchedCat.id ||
      productSlug === matchedCat.slug ||
      productCategoryName === matchedCat.name.toLowerCase()
    );
  });
}

function filterProducts(
  products: CatalogProduct[],
  brands: ShopBrand[],
  categories: ShopCategory[],
  {
    query,
    sort,
    categoryFilterApplied,
    selectedCategories,
    selectedBrands,
    priceFilterApplied,
    priceMin,
    priceMax,
  }: {
    query: string;
    sort: string;
    categoryFilterApplied: boolean;
    selectedCategories: string[];
    selectedBrands: string[];
    priceFilterApplied: boolean;
    priceMin: number;
    priceMax: number;
  },
) {
  const filtered = products.filter((product) => {
    const isCategoryMatch =
      !categoryFilterApplied ||
      matchesSelectedCategory(product, selectedCategories, categories);
    const isBrandMatch =
      selectedBrands.length === 0 || selectedBrands.includes(product.brandId);
    const isPriceMatch =
      !priceFilterApplied ||
      (product.price != null &&
        product.price >= priceMin &&
        product.price <= priceMax);

    return (
      matchesSearch(product, query, brands) &&
      isCategoryMatch &&
      isBrandMatch &&
      isPriceMatch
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
}

export default function ShopCatalog({
  initialView = "grid",
  sidebar = false,
  initialCategory,
}: ShopCatalogProps) {
  const [dynamicProducts, setDynamicProducts] = useState<CatalogProduct[]>([]);
  const [dynamicCategories, setDynamicCategories] = useState<ShopCategory[]>([]);
  const [dynamicBrands, setDynamicBrands] = useState<ShopBrand[]>([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [view, setView] = useState<"grid" | "list">(initialView);
  const [searchText, setSearchText] = useState("");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState(DEFAULT_SORT);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialCategory ? [initialCategory] : [],
  );
  const [categoryFilterApplied, setCategoryFilterApplied] = useState(
    Boolean(initialCategory),
  );
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(150);
  const [priceFilterApplied, setPriceFilterApplied] = useState(false);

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

  useEffect(() => {
    let cancelled = false;

    const loadCatalog = async () => {
      try {
        const [productResult, categoryResult, brandResult] =
          await Promise.allSettled([
            apiRequest<unknown>(
              `products?page=1&per_page=${API_PER_PAGE}&include=variants`,
            ),
            apiRequest<unknown>("categories"),
            apiRequest<unknown>("brands"),
          ]);

        if (cancelled) return;

        let mappedCategories: ShopCategory[] = [];
        if (categoryResult.status === "fulfilled") {
          const categoryRows = extractList(categoryResult.value);
          mappedCategories = categoryRows.map((row) => {
            const category = (row ?? {}) as Record<string, unknown>;
            return {
              id: String(category.id ?? category.slug ?? ""),
              slug: String(category.slug ?? category.id ?? ""),
              name: String(category.name ?? "Category"),
              description: String(category.description ?? ""),
            };
          });
          setDynamicCategories(mappedCategories);
        }

        if (productResult.status === "rejected") {
          setApiError(
            productResult.reason instanceof Error
              ? productResult.reason.message
              : "Could not load products from the storefront API.",
          );
        } else {
          const productPayload = productResult.value;
          const productRows = extractList(productPayload);
          const pagination = (productPayload ?? {}) as {
            meta?: { last_page?: number };
            last_page?: number;
          };
          const mappedProducts = productRows
            .filter((row) => row !== null && row !== undefined)
            .map((row) => mapApiProduct(row, mappedCategories))
            .filter((item): item is CatalogProduct => Boolean(item));

          setDynamicProducts(mappedProducts);

          const maxFoundPrice = mappedProducts.reduce((max, item) => {
            const p = typeof item.price === "number" ? item.price : 0;
            return p > max ? Math.ceil(p) : max;
          }, 150);
          setPriceMax(Math.max(150, maxFoundPrice));

          setLastPage(
            Number(pagination.meta?.last_page ?? pagination.last_page ?? 1),
          );
        }

        if (brandResult.status === "fulfilled") {
          const brandRows = extractList(brandResult.value);
          setDynamicBrands(
            brandRows.map((row) => {
              const brand = (row ?? {}) as Record<string, unknown>;
              return {
                id: String(brand.id ?? brand.slug ?? ""),
                slug: String(brand.slug ?? brand.id ?? ""),
                name: String(brand.name ?? "Brand"),
              };
            }),
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void loadCatalog();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (page <= 1) return;
    let cancelled = false;

    void apiRequest<unknown>(
      `products?page=${page}&per_page=${API_PER_PAGE}&include=variants`,
    )
      .then((payload) => {
        if (cancelled) return;
        const rows = extractList(payload);
        const mappedMore = rows
          .filter((row) => row !== null && row !== undefined)
          .map((row) => mapApiProduct(row, dynamicCategories))
          .filter((item): item is CatalogProduct => Boolean(item));
        setDynamicProducts((current) => [...current, ...mappedMore]);
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setApiError(
            error instanceof Error
              ? error.message
              : "Could not load more products.",
          );
          setLastPage(page);
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingMore(false);
      });

    return () => {
      cancelled = true;
    };
  }, [page, dynamicCategories]);

  const toggleCategory = (categoryId: string) => {
    setCategoryFilterApplied(true);
    setSelectedCategories((current) =>
      current.includes(categoryId)
        ? current.filter((value) => value !== categoryId)
        : [...current, categoryId],
    );
  };

  const toggleBrand = (brandId: string) => {
    setSelectedBrands((current) =>
      current.includes(brandId)
        ? current.filter((value) => value !== brandId)
        : [...current, brandId],
    );
  };

  const filters = {
    query,
    sort,
    categoryFilterApplied,
    selectedCategories,
    selectedBrands,
    priceFilterApplied,
    priceMin,
    priceMax,
  };

  const filteredProducts = filterProducts(
    dynamicProducts,
    dynamicBrands,
    dynamicCategories,
    filters,
  );

  const displayedProducts = filteredProducts.slice(0, visibleLimit);
  const hasMore = visibleLimit < filteredProducts.length || page < lastPage;

  useEffect(() => {
    const sentinel = loadMoreRef.current;
    if (!sentinel || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          if (visibleLimit < filteredProducts.length) {
            setVisibleState({
              filterKey,
              limit: visibleLimit + ITEMS_PER_LOAD,
            });
          } else if (page < lastPage && !loadingMore) {
            setLoadingMore(true);
            setPage((current) => current + 1);
          }
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [
    hasMore,
    filteredProducts.length,
    visibleLimit,
    page,
    lastPage,
    loadingMore,
    filterKey,
  ]);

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
    setSort(DEFAULT_SORT);
  };

  const totalMatchingCount = filteredProducts.length;
  const currentlyShowingCount = displayedProducts.length;

  const hasActiveFilters =
    Boolean(query) ||
    (categoryFilterApplied && selectedCategories.length > 0) ||
    selectedBrands.length > 0 ||
    priceFilterApplied;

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
          margin-bottom: 32px;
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
        {apiError && (
          <p role="alert" style={{ color: "#dc2626", marginBottom: "14px" }}>
            {apiError}
          </p>
        )}

        <div className="kbh-toolbar">
          <form onSubmit={handleSearch} className="kbh-search-form">
            <input
              type="text"
              placeholder="Search the menu..."
              value={searchText}
              onChange={(event) => {
                const nextVal = event.target.value;
                setSearchText(nextVal);
                if (!nextVal.trim()) setQuery("");
              }}
              aria-label="Search dishes by name or ingredient"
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
                ? `Showing ${currentlyShowingCount} of ${totalMatchingCount} matching dishes`
                : `Showing ${currentlyShowingCount} of ${dynamicProducts.length} dishes`}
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
                key={sort}
                name="shop-sort"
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
                categories={dynamicCategories}
                brands={dynamicBrands}
                featuredProduct={dynamicProducts[0]}
                priceMin={priceMin}
                priceMax={priceMax}
                onPriceMinChange={setPriceMin}
                onPriceMaxChange={setPriceMax}
                onPriceApply={() => setPriceFilterApplied(true)}
              />
            </aside>
          )}

          <div className="kbh-shop-main">
            {view === "grid" ? (
              <div className="kbh-shop-grid">
                {displayedProducts.length > 0 ? (
                  displayedProducts.map((product) => (
                    <div key={product.id} style={{ height: "100%" }}>
                      <ProductCard product={product} />
                    </div>
                  ))
                ) : (
                  <div className="kbh-empty-box">
                    <h4 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "8px" }}>
                      {loading
                        ? "Loading menu..."
                        : apiError
                          ? "Menu unavailable"
                          : "No products available"}
                    </h4>
                    <p style={{ color: "#6b7280", margin: 0 }}>
                      {loading
                        ? "Loading products from the storefront."
                        : apiError ||
                        "There are no published products matching your selection."}
                    </p>
                    {!loading && (
                      <button
                        type="button"
                        onClick={clearAllFilters}
                        className="kbh-clear-btn"
                      >
                        Clear Filters
                      </button>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="kbh-shop-list">
                {displayedProducts.length > 0 ? (
                  displayedProducts.map((product) => (
                    <ProductCard product={product} list key={product.id} />
                  ))
                ) : (
                  <div className="kbh-empty-box">
                    <h4 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "8px" }}>
                      No dishes found
                    </h4>
                    <p style={{ color: "#6b7280", margin: 0 }}>
                      Try adjusting your search or filter criteria.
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
            )}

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
                  gap: "8px",
                }}
              >
                <span>
                  {loadingMore
                    ? "Loading more products..."
                    : "Scroll to load more products..."}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}