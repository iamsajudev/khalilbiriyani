"use client";

import Link from "next/link";
import { useState, type KeyboardEvent } from "react";
import {
  formatPrice,
  type CatalogProduct,
  type ShopBrand,
} from "./products";

type ShopFiltersSidebarProps = {
  selectedCategories: string[];
  onCategoryToggle: (categoryId: string) => void;
  selectedBrands: string[];
  onBrandToggle: (brandId: string) => void;
  categories: Array<{ id: string; name: string; description: string }>;
  brands: ShopBrand[];
  featuredProduct?: CatalogProduct;
  priceMin: number;
  priceMax: number;
  onPriceMinChange: (value: number) => void;
  onPriceMaxChange: (value: number) => void;
  onPriceApply: () => void;
};

export default function ShopFiltersSidebar({
  selectedCategories,
  onCategoryToggle,
  selectedBrands,
  onBrandToggle,
  categories,
  brands,
  featuredProduct,
  priceMin,
  priceMax,
  onPriceMinChange,
  onPriceMaxChange,
  onPriceApply,
}: ShopFiltersSidebarProps) {
  const [openSections, setOpenSections] = useState({
    categories: true,
    brands: true,
    price: true,
    bestSellers: true,
  });

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections((current) => ({ ...current, [section]: !current[section] }));
  };

  const handleHeaderKeyDown = (
    event: KeyboardEvent<HTMLDivElement>,
    section: keyof typeof openSections,
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleSection(section);
    }
  };

  const renderSectionHeader = (
    section: keyof typeof openSections,
    title: string,
  ) => (
    <div
      className="sidebar-header"
      role="button"
      tabIndex={0}
      aria-expanded={openSections[section]}
      onClick={() => toggleSection(section)}
      onKeyDown={(event) => handleHeaderKeyDown(event, section)}
    >
      <div className="head-title">{title}</div>
      <i className="fas fa-chevron-down toggle-icon" />
    </div>
  );

  return (
    <div className="shop-sidebar-area">
      <div className={`shop-sidebar-item${openSections.categories ? " active" : ""}`}>
        {renderSectionHeader("categories", "Menu categories")}
        <div className="sidebar-content">
          <div className="sidebar-inner">
            <div className="checkbox-group">
              {categories.map((category) => (
                <label className="custom-checkbox" key={category.id}>
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(category.id)}
                    onChange={() => onCategoryToggle(category.id)}
                  />
                  <span className="checkmark" />
                  {category.name}
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className={`shop-sidebar-item${openSections.brands ? " active" : ""}`}>
        {renderSectionHeader("brands", "Brands")}
        <div className="sidebar-content">
          <div className="sidebar-inner">
            <div className="checkbox-group">
              {brands.map((brand) => (
                <label className="custom-checkbox" key={brand.id}>
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand.id)}
                    onChange={() => onBrandToggle(brand.id)}
                  />
                  <span className="checkmark" />
                  {brand.name}
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className={`shop-sidebar-item${openSections.price ? " active" : ""}`}>
        {renderSectionHeader("price", "Filter by price")}
        <div className="sidebar-content">
          <div className="sidebar-inner">
            <div className="price-filter-widget">
              <div className="slider-wrapper">
                <div className="slider-track" />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={priceMin}
                  className="range-min"
                  aria-label="Minimum price"
                  onChange={(event) =>
                    onPriceMinChange(Math.min(Number(event.target.value), priceMax))
                  }
                />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={priceMax}
                  className="range-max"
                  aria-label="Maximum price"
                  onChange={(event) =>
                    onPriceMaxChange(Math.max(Number(event.target.value), priceMin))
                  }
                />
              </div>
              <div className="filter-bottom">
                <div className="price-value">
                  Price: <span>${priceMin} – ${priceMax}</span>
                </div>
                <button className="filter-btn" type="button" onClick={onPriceApply}>
                  Filter
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <div
        className={`shop-sidebar-item${openSections.bestSellers ? " active" : ""}`}
      >
        {renderSectionHeader("bestSellers", "Featured dishes")}
        <div className="sidebar-content">
          <div className="sidebar-inner">
            <ul className="post-inner">
              {bestSellers.map((product) => (
                <li key={product.id}>
                  <div className="thumb">
                    <img src={product.image} alt={product.name} />
                  </div>
                  <div className="content">
                    <h2 className="title">{product.name}</h2>
                    <div className="price-list">
                      <span>{formatPrice(product.price)}</span>
                      <Link
                        href="/shop-cart"
                        className="cart-icon"
                        aria-label={`Add ${product.name} to cart`}
                        onClick={() => addToCart(product)}
                      >
                        <i className="fa-solid fa-basket-shopping" />
                      </Link>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div> */}
      {featuredProduct && (
        <div
          className="shop-sidebar-inner-banner bg-cover"
          style={{ backgroundImage: "url('/assets/img/inner/banner-bg.jpg')" }}
        >
          <div className="content">
            <div className="title">{featuredProduct.name}</div>
            <div className="text">{featuredProduct.description}</div>
            <div className="price-items">
              <span>{formatPrice(featuredProduct.price)}</span>
            </div>
            <Link
              href={`/shop-details?product=${featuredProduct.id}`}
              className="theme-btn small-btn"
            >
              View product <i className="fa-solid fa-arrow-right" />
            </Link>
          </div>
          <div className="rice-image">
            <img src={featuredProduct.image} alt={featuredProduct.name} />
          </div>
        </div>
      )}
    </div>
  );
}
