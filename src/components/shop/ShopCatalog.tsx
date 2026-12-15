"use client";

import { useState, useEffect, useRef, type FormEvent } from "react";
import NiceSelect, { type NiceSelectOption } from "@/components/inner-pages/NiceSelect";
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

function matchesSearch(product: CatalogProduct, query: string, brands: ShopBrand[]) {
  const searchContent = [
    product.name,
    product.description,
    product.category,
    brands.find((brand) => brand.id === product.brandId)?.name ?? "",
    ...product.tags,
  ]
    .join(" ")
    .toLowerCase();
  return searchContent.includes(query.toLowerCase());
}

function filterProducts(
  products: CatalogProduct[],
  brands: ShopBrand[],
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
    const matchesCategory =
      !categoryFilterApplied ||
      selectedCategories.length === 0 ||
      selectedCategories.includes(product.categoryId);
    const matchesBrand =
      selectedBrands.length === 0 || selectedBrands.includes(product.brandId);
    const matchesPrice =
      !priceFilterApplied ||
      (product.price != null && product.price >= priceMin && product.price <= priceMax);

    return (
      matchesSearch(product, query, brands) &&
      matchesCategory &&
      matchesBrand &&
      matchesPrice
    );
  });

  if (sort === "price-low") {
    return [...filtered].sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  }
  if (sort === "price-high") {
    return [...filtered].sort((a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity));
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
  const [sort, setSort] = useState("default");
  const [selectedCategories, setSelectedCategories] = useState(
    initialCategory ? [initialCategory] : [],
  );
  const [categoryFilterApplied, setCategoryFilterApplied] =
    useState(Boolean(initialCategory));
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(100);
  const [priceFilterApplied, setPriceFilterApplied] = useState(false);

  // Infinite scroll state & ref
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
        const [productResult, categoryResult, brandResult] = await Promise.allSettled([
          apiRequest<unknown>("products?page=1&per_page=50&include=variants"),
          apiRequest<unknown>("categories"),
          apiRequest<unknown>("brands"),
        ]);

        if (cancelled) return;

        if (productResult.status === "rejected") {
          setApiError(
            productResult.reason instanceof Error
              ? productResult.reason.message
              : "Could not load products from the storefront API.",
          );
        } else {
          const productPayload = productResult.value;
          const productRows = unwrapData<unknown[]>(productPayload);
          const pagination = productPayload as {
            meta?: { last_page?: number };
            last_page?: number;
          };
          const mappedCategories =
            categoryResult.status === "fulfilled"
              ? (unwrapData<unknown[]>(categoryResult.value) ?? []).map((row) => {
                  const category = row as Record<string, unknown>;
                  return {
                    id: String(category.id ?? category.slug ?? ""),
                    slug: String(category.slug ?? category.id ?? ""),
                    name: String(category.name ?? "Category"),
                    description: String(category.description ?? ""),
                  };
                })
              : [];
          setDynamicProducts(
            Array.isArray(productRows)
              ? productRows.map((row) => mapApiProduct(row, mappedCategories))
              : [],
          );
          setLastPage(
            Number(pagination.meta?.last_page ?? pagination.last_page ?? 1),
          );
        }

        if (categoryResult.status === "fulfilled") {
          const categoryRows = unwrapData<unknown[]>(categoryResult.value);
          if (Array.isArray(categoryRows)) {
            setDynamicCategories(
              categoryRows.map((row) => {
                const category = row as Record<string, unknown>;
                return {
                  id: String(category.id ?? category.slug ?? ""),
                  slug: String(category.slug ?? category.id ?? ""),
                  name: String(category.name ?? "Category"),
                  description: String(category.description ?? ""),
                };
              }),
            );
          }
        }

        if (brandResult.status === "fulfilled") {
          const brandRows = unwrapData<unknown[]>(brandResult.value);
          if (Array.isArray(brandRows)) {
            setDynamicBrands(
              brandRows.map((row) => {
                const brand = row as Record<string, unknown>;
                return {
                  id: String(brand.id ?? brand.slug ?? ""),
                  slug: String(brand.slug ?? brand.id ?? ""),
                  name: String(brand.name ?? "Brand"),
                };
              }),
            );
          }
        }

        const lookupFailure =
          categoryResult.status === "rejected"
            ? categoryResult.reason
            : brandResult.status === "rejected"
              ? brandResult.reason
              : null;
        if (lookupFailure) {
          setApiError(
            lookupFailure instanceof Error
              ? `Some catalog filters could not be loaded: ${lookupFailure.message}`
              : "Some catalog filters could not be loaded.",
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
    if (page === 1) return;
    let cancelled = false;
    void apiRequest<unknown>(
      `products?page=${page}&per_page=50&include=variants`,
    )
      .then((payload) => {
        if (cancelled) return;
        const rows = unwrapData<unknown[]>(payload);
        if (Array.isArray(rows)) {
          setDynamicProducts((current) => [
            ...current,
            ...rows.map((row) => mapApiProduct(row, dynamicCategories)),
          ]);
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setApiError(
            error instanceof Error ? error.message : "Could not load more products.",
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

  const gridProducts = filterProducts(dynamicProducts, dynamicBrands, filters);
  const matchingListProducts = filterProducts(
    dynamicProducts,
    dynamicBrands,
    filters,
  );

  const activeProducts = view === "grid" ? gridProducts : matchingListProducts;
  const displayedGridProducts = gridProducts.slice(0, visibleLimit);
  const displayedListProducts = matchingListProducts.slice(0, visibleLimit);
  const hasMore = visibleLimit < activeProducts.length || page < lastPage;

  // ফিল্টার, সার্চ, সর্ট বা ভিউ পরিবর্তন হলে আবার ১০টিতে রিসেট হবে
  // নিচে স্ক্রল করলে আরও ১০টি আইটেম লোড হবে
  useEffect(() => {
    const sentinel = loadMoreRef.current;
    if (!sentinel || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          if (visibleLimit < activeProducts.length) {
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
    activeProducts.length,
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

  const totalMatchingCount = activeProducts.length;
  const currentlyShowingCount =
    view === "grid" ? displayedGridProducts.length : displayedListProducts.length;

  const hasActiveFilters =
    Boolean(query) ||
    categoryFilterApplied ||
    selectedBrands.length > 0 ||
    priceFilterApplied;

  return (
    <section className="food-category-section-4 section-padding fix bg-[#F9F8F6]">
      <div className="container mx-auto px-4 lg:px-8">
        {apiError && dynamicProducts.length > 0 && (
          <p role="alert" className="mb-3">{apiError}</p>
        )}

        {/* Toolbar: Search, Showing Info, View Toggle, Sort */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-8 flex flex-col lg:flex-row items-center justify-between gap-4">

          {/* Search Form */}
          <form onSubmit={handleSearch} className="relative w-full lg:w-[400px]">
            <input
              type="text"
              placeholder="Search the menu..."
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              aria-label="Search dishes by name or ingredient"
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-full text-sm outline-none focus:ring-2 focus:ring-[#E64103] focus:border-transparent transition-all"
            />
            <button
              type="submit"
              aria-label="Search"
              className="absolute left-0 top-0 h-full w-12 flex items-center justify-center text-gray-500 hover:text-[#E64103]"
            >
              <i className="fa-regular fa-magnifying-glass" />
            </button>
          </form>

          {/* Right Side Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between w-full lg:w-auto gap-4">
            <p className="text-sm text-gray-500 whitespace-nowrap">
              {hasActiveFilters
                ? `Showing ${currentlyShowingCount} of ${totalMatchingCount} matching dishes`
                : `Showing ${currentlyShowingCount} of ${dynamicProducts.length} dishes`}
            </p>

            <div className="flex items-center gap-4">
              {/* Grid/List Toggle */}
              <div className="flex items-center gap-2 p-1 bg-gray-50 rounded-lg border border-gray-200">
                <button
                  type="button"
                  aria-label="Grid view"
                  onClick={() => setView("grid")}
                  className={`flex items-center justify-center w-9 h-9 rounded-md transition-colors ${view === "grid" ? "!bg-[#E64103] !text-white shadow-sm" : "text-gray-400 hover:text-gray-800"
                    }`}
                >
                  <i className="fa-solid fa-grid" />
                </button>
                <button
                  type="button"
                  aria-label="List view"
                  onClick={() => setView("list")}
                  className={`flex items-center justify-center w-9 h-9 rounded-md transition-colors ${view === "list" ? "!bg-[#E64103] !text-white shadow-sm" : "text-gray-400 hover:text-gray-800"
                    }`}
                >
                  <i className="fa-solid fa-list" />
                </button>
              </div>

              {/* Sort Dropdown */}
              <div className="min-w-[150px]">
                <NiceSelect
                  name="shop-sort"
                  options={sortOptions}
                  defaultValue={sort}
                  onValueChange={setSort}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Sidebar - বাম দিকে */}
          {sidebar && (
            <div className="w-full lg:w-1/4 order-1 lg:order-1">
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
            </div>
          )}

          {/* Product Grid/List - ডান দিকে এবং ৩ কলাম */}
          <div className={`w-full ${sidebar ? "lg:w-3/4" : ""} order-2 lg:order-2`}>
            {view === "grid" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedGridProducts.length > 0 ? (
                  displayedGridProducts.map((product) => (
                    <div key={product.id} className="h-full">
                      <ProductCard product={product} />
                    </div>
                  ))
                ) : (
                  <div className="col-span-full text-center py-20 bg-white rounded-2xl border border-gray-100">
                    <div className="w-20 h-20 mx-auto bg-gray-50 rounded-full flex items-center justify-center mb-4">
                      <i className="fa-regular fa-face-frown text-3xl text-gray-400" />
                    </div>
                    <h4 className="text-xl font-bold text-gray-800 mb-2">
                      {loading
                        ? "Loading menu..."
                        : apiError
                          ? "Menu unavailable"
                          : "No products available"}
                    </h4>
                    <p className="text-gray-500">
                      {loading
                        ? "Loading products from the storefront."
                        : apiError ||
                          "There are no published products in the storefront catalog."}
                    </p>
                    <button
                      onClick={() => {
                        setSearchText("");
                        setQuery("");
                        setSelectedCategories([]);
                        setCategoryFilterApplied(false);
                        setSelectedBrands([]);
                        setPriceFilterApplied(false);
                      }}
                      className="mt-6 px-6 py-2.5 !bg-[#E64103] !text-white rounded-full font-semibold hover:!bg-[#c93802] transition-colors"
                    >
                      Clear Filters
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {displayedListProducts.length > 0 ? (
                  displayedListProducts.map((product) => (
                    <ProductCard product={product} list key={product.id} />
                  ))
                ) : (
                  <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
                    <h4 className="text-xl font-bold text-gray-800 mb-2">No dishes found</h4>
                    <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
                  </div>
                )}
              </div>
            )}

            {/* Infinite Scroll Trigger / Sentinel */}
            {hasMore && (
              <div
                ref={loadMoreRef}
                className="w-full py-8 flex items-center justify-center text-gray-500 text-sm gap-2"
              >
                <span className="w-5 h-5 border-2 border-[#E64103] border-t-transparent rounded-full animate-spin" />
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