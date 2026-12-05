"use client";

import { useMemo, useState, type FormEvent } from "react";
import NiceSelect, { type NiceSelectOption } from "@/components/inner-pages/NiceSelect";
import ProductCard from "./ProductCard";
import ShopFiltersSidebar from "./ShopFiltersSidebar";
import { catalogProducts, listProducts, type CatalogProduct } from "./products";

const sortOptions: NiceSelectOption[] = [
  { label: "Default Shorting", value: "default" },
  { label: " Sort by popularity", value: "popularity" },
  { label: "Sort by popularity", value: "popularity-2" },
  { label: " Sort by latest", value: "latest" },
];

type ShopCatalogProps = {
  initialView?: "grid" | "list";
  sidebar?: boolean;
};

function PageNavigation({ view }: { view: "grid" | "list" }) {
  return (
    <div className="page-nav-wrap text-center">
      <ul>
        <li><a className="page-numbers" href={`#${view}`} onClick={(event) => event.preventDefault()}>01</a></li>
        <li><a className="page-numbers" href={`#${view}`} onClick={(event) => event.preventDefault()}>02</a></li>
        <li><a className="page-numbers" href={`#${view}`} onClick={(event) => event.preventDefault()}>03</a></li>
        <li className="active"><a className="page-numbers" href={`#${view}`} onClick={(event) => event.preventDefault()}>next</a></li>
      </ul>
    </div>
  );
}

function matchesSearch(product: CatalogProduct, query: string) {
  const searchContent = [
    product.name,
    product.description,
    product.category,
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
    priceFilterApplied,
    priceMin,
    priceMax,
  }: {
    query: string;
    sort: string;
    categoryFilterApplied: boolean;
    selectedCategories: string[];
    priceFilterApplied: boolean;
    priceMin: number;
    priceMax: number;
  },
) {
  const filtered = products.filter((product) => {
    const matchesCategory =
      !categoryFilterApplied ||
      selectedCategories.length === 0 ||
      selectedCategories.some(
        (category) =>
          product.category === category ||
          product.tags.some(
            (tag) => tag.toLowerCase() === category.toLowerCase(),
          ),
      );
    const matchesPrice =
      !priceFilterApplied ||
      (product.price >= priceMin && product.price <= priceMax);

    return matchesSearch(product, query) && matchesCategory && matchesPrice;
  });

  return sort === "latest" ? filtered.reverse() : filtered;
}

export default function ShopCatalog({
  initialView = "grid",
  sidebar = false,
}: ShopCatalogProps) {
  const [view, setView] = useState<"grid" | "list">(initialView);
  const [searchText, setSearchText] = useState("");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("default");
  const [selectedCategories, setSelectedCategories] = useState(["Burger"]);
  const [categoryFilterApplied, setCategoryFilterApplied] = useState(false);
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(100);
  const [priceFilterApplied, setPriceFilterApplied] = useState(false);

  const toggleCategory = (category: string) => {
    setCategoryFilterApplied(true);
    setSelectedCategories((current) =>
      current.includes(category)
        ? current.filter((value) => value !== category)
        : [...current, category],
    );
  };

  const gridProducts = useMemo(
    () =>
      filterProducts(catalogProducts, {
        query,
        sort,
        categoryFilterApplied,
        selectedCategories,
        priceFilterApplied,
        priceMin,
        priceMax,
      }),
    [
      query,
      sort,
      categoryFilterApplied,
      selectedCategories,
      priceFilterApplied,
      priceMin,
      priceMax,
    ],
  );
  const matchingListProducts = useMemo(
    () =>
      filterProducts(listProducts, {
        query,
        sort,
        categoryFilterApplied,
        selectedCategories,
        priceFilterApplied,
        priceMin,
        priceMax,
      }),
    [
      query,
      sort,
      categoryFilterApplied,
      selectedCategories,
      priceFilterApplied,
      priceMin,
      priceMax,
    ],
  );

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setQuery(searchText.trim());
  };

  const visibleCount =
    view === "grid" ? gridProducts.length : matchingListProducts.length;
  const hasActiveFilters =
    Boolean(query) || categoryFilterApplied || priceFilterApplied;
  const columnClass = sidebar
    ? "col-xxl-4 col-xl-6 col-lg-4 col-md-6 wow fadeInUp"
    : "col-xxl-3 col-xl-4 col-lg-4 col-md-6 wow fadeInUp";

  return (
    <section className="food-category-section-4 section-padding fix">
      <div className="container">
        <div className="shop-notices-wrapper">
          <form onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search..."
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              aria-label="Search products by name or tag"
            />
            <button type="submit" aria-label="Search">
              <i className="fa-regular fa-magnifying-glass" />
            </button>
          </form>
          <div className="shop-showing">
            <p>
              {hasActiveFilters
                ? `Showing 1–${visibleCount} of ${visibleCount} results`
                : "Showing 1–12 of 13 results"}
            </p>
            <ul className="nav" role="tablist">
              <li className="nav-item">
                <a
                  id="grid-tab"
                  href="#grid"
                  data-bs-toggle="tab"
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
                  data-bs-toggle="tab"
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
                  {gridProducts.map((product, index) => (
                    <div
                      className={columnClass}
                      data-wow-delay={`.${((index % 4) + 1) * 2}s`}
                      key={product.id}
                    >
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>
                <PageNavigation view="grid" />
              </div>
              <div
                id="list"
                className={`tab-pane fade${view === "list" ? " show active" : ""}`}
                role="tabpanel"
                aria-labelledby="list-tab"
              >
                <div className="shop-list-area">
                  {matchingListProducts.map((product) => (
                    <ProductCard product={product} list key={product.id} />
                  ))}
                </div>
                <PageNavigation view="list" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
