"use client";

import { useState, type FormEvent } from "react";
import NiceSelect, { type NiceSelectOption } from "@/components/inner-pages/NiceSelect";
import ProductCard from "./ProductCard";
import ShopFiltersSidebar from "./ShopFiltersSidebar";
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

  return (
    <section className="food-category-section-4 section-padding fix bg-[#F9F8F6]">
      <div className="container mx-auto px-4 lg:px-8">
        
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
                ? `Showing ${visibleCount} of ${catalogProducts.length} dishes`
                : `Showing all ${catalogProducts.length} dishes`}
            </p>

            <div className="flex items-center gap-4">
              {/* Grid/List Toggle */}
              <div className="flex items-center gap-2 p-1 bg-gray-50 rounded-lg border border-gray-200">
                <button
                  type="button"
                  aria-label="Grid view"
                  onClick={() => setView("grid")}
                  className={`flex items-center justify-center w-9 h-9 rounded-md transition-colors ${
                    view === "grid" ? "!bg-[#E64103] !text-white shadow-sm" : "text-gray-400 hover:text-gray-800"
                  }`}
                >
                  <i className="fa-solid fa-grid" />
                </button>
                <button
                  type="button"
                  aria-label="List view"
                  onClick={() => setView("list")}
                  className={`flex items-center justify-center w-9 h-9 rounded-md transition-colors ${
                    view === "list" ? "!bg-[#E64103] !text-white shadow-sm" : "text-gray-400 hover:text-gray-800"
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
                categories={categories}
                brands={brands} /* <--- এই লাইনটি যোগ করা হয়েছে */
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
                {gridProducts.length > 0 ? (
                  gridProducts.map((product) => (
                    <div key={product.id} className="h-full">
                      <ProductCard product={product} />
                    </div>
                  ))
                ) : (
                  <div className="col-span-full text-center py-20 bg-white rounded-2xl border border-gray-100">
                    <div className="w-20 h-20 mx-auto bg-gray-50 rounded-full flex items-center justify-center mb-4">
                      <i className="fa-regular fa-face-frown text-3xl text-gray-400" />
                    </div>
                    <h4 className="text-xl font-bold text-gray-800 mb-2">No dishes found</h4>
                    <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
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
                {matchingListProducts.length > 0 ? (
                  matchingListProducts.map((product) => (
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
          </div>
        </div>
      </div>
    </section>
  );
}