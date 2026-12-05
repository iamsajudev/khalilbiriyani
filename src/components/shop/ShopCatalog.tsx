"use client";

import { useState, type FormEvent } from "react";
import NiceSelect, { type NiceSelectOption } from "@/components/inner-pages/NiceSelect";
import ProductCard from "./ProductCard";
import ShopFiltersSidebar from "./ShopFiltersSidebar";
import mockData from "@/data/mock-data.json";
import {
  brands,
  catalogProducts,
  categories,
  listProducts,
  type CatalogProduct,
} from "./products";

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

function matchesSearch(product: CatalogProduct, query: string) {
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
      (product.price >= priceMin && product.price <= priceMax);

    return (
      matchesSearch(product, query) &&
      matchesCategory &&
      matchesBrand &&
      matchesPrice
    );
  });

  if (sort === "price-low") return filtered.sort((a, b) => a.price - b.price);
  if (sort === "price-high") return filtered.sort((a, b) => b.price - a.price);
  return sort === "latest" ? filtered.reverse() : filtered;
}

export default function ShopCatalog({
  initialView = "grid",
  sidebar = false,
  initialCategory,
}: ShopCatalogProps) {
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
  const gridProducts = filterProducts(catalogProducts, filters);
  const matchingListProducts = filterProducts(listProducts, filters);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setQuery(searchText.trim());
  };

  const visibleCount =
    view === "grid" ? gridProducts.length : matchingListProducts.length;
  const hasActiveFilters =
    Boolean(query) ||
    categoryFilterApplied ||
    selectedBrands.length > 0 ||
    priceFilterApplied;
  const columnClass = sidebar
    ? "col-xxl-4 col-xl-6 col-lg-4 col-md-6 wow fadeInUp"
    : "col-xxl-3 col-xl-4 col-lg-4 col-md-6 wow fadeInUp";

  return (
    <section className="food-category-section-4 section-padding fix">
      <div className="container">
        <p className="small text-center mb-4">
          {mockData.dataNotice}{" "}
          <a
            href={mockData.company.orderUrl}
            target="_blank"
            rel="noreferrer"
          >
            Open the official ordering page.
          </a>
        </p>
        <div className="shop-notices-wrapper">
          <form onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search the menu..."
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              aria-label="Search dishes by name or ingredient"
            />
            <button type="submit" aria-label="Search">
              <i className="fa-regular fa-magnifying-glass" />
            </button>
          </form>
          <div className="shop-showing">
            <p>
              {hasActiveFilters
                ? `Showing ${visibleCount} of ${catalogProducts.length} dishes`
                : `Showing all ${catalogProducts.length} dishes`}
            </p>
            <ul className="nav" role="tablist">
              <li className="nav-item">
                <a
                  id="grid-tab"
                  href="#grid"
                  className={`nav-link${view === "grid" ? " active" : ""}`}
                  role="tab"
                  aria-controls="grid"
                  aria-label="Grid view"
                  aria-selected={view === "grid"}
                  onClick={(event) => {
                    event.preventDefault();
                    setView("grid");
                  }}
                >
                  <i className="fa-solid fa-grid" />
                </a>
              </li>
              <li className="nav-item">
                <a
                  id="list-tab"
                  href="#list"
                  className={`nav-link${view === "list" ? " active" : ""}`}
                  role="tab"
                  aria-controls="list"
                  aria-label="List view"
                  aria-selected={view === "list"}
                  onClick={(event) => {
                    event.preventDefault();
                    setView("list");
                  }}
                >
                  <i className="fa-solid fa-list" />
                </a>
              </li>
            </ul>
            <div className="form-clt">
              <div className="form">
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
        <div className={sidebar ? "row" : undefined}>
          {sidebar && (
            <div className="col-xl-3 col-lg-5 order-2 order-xl-1">
              <ShopFiltersSidebar
                selectedCategories={selectedCategories}
                onCategoryToggle={toggleCategory}
                selectedBrands={selectedBrands}
                onBrandToggle={toggleBrand}
                categories={categories}
                priceMin={priceMin}
                priceMax={priceMax}
                onPriceMinChange={setPriceMin}
                onPriceMaxChange={setPriceMax}
                onPriceApply={() => setPriceFilterApplied(true)}
              />
            </div>
          )}
          <div className={sidebar ? "col-xl-9 order-1 order-xl-2" : undefined}>
            <div className="tab-content">
              <div
                id="grid"
                className={`tab-pane fade${view === "grid" ? " show active" : ""}`}
                role="tabpanel"
                aria-labelledby="grid-tab"
              >
                <div className="row">
                  {gridProducts.length > 0 ? (
                    gridProducts.map((product, index) => (
                      <div
                        className={columnClass}
                        data-wow-delay={`.${((index % 4) + 1) * 2}s`}
                        key={product.id}
                      >
                        <ProductCard product={product} />
                      </div>
                    ))
                  ) : (
                    <p className="col-12">No dishes match your filters.</p>
                  )}
                </div>
              </div>
              <div
                id="list"
                className={`tab-pane fade${view === "list" ? " show active" : ""}`}
                role="tabpanel"
                aria-labelledby="list-tab"
              >
                <div className="shop-list-area">
                  {matchingListProducts.length > 0 ? (
                    matchingListProducts.map((product) => (
                      <ProductCard product={product} list key={product.id} />
                    ))
                  ) : (
                    <p>No dishes match your filters.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
