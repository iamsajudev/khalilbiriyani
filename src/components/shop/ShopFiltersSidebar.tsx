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
  categories: Array<{ id: string; slug?: string; name: string; description: string }>;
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
  });

  const sliderMax = Math.max(150, Math.ceil(priceMax || 150));
  const safeMin = Math.max(0, Math.min(priceMin, sliderMax));
  const safeMax = Math.max(safeMin, Math.min(priceMax || sliderMax, sliderMax));

  const minPercent = (safeMin / sliderMax) * 100;
  const maxPercent = (safeMax / sliderMax) * 100;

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
    <button
      type="button"
      className="kbh-sb-header"
      aria-expanded={openSections[section]}
      onClick={() => toggleSection(section)}
      onKeyDown={(event) =>
        handleHeaderKeyDown(
          event as unknown as KeyboardEvent<HTMLDivElement>,
          section,
        )
      }
    >
      <span className="kbh-sb-title">{title}</span>
      <i
        style={{ fontSize: "10px", marginLeft: "8px" }}
        className={`fa-solid fa-chevron-down text-sm kbh-sb-chevron${openSections[section] ? " open" : ""
          }`}
      />
    </button>
  );

  const featuredRecord = featuredProduct as unknown as
    | Record<string, unknown>
    | undefined;
  const featuredHref = featuredProduct
    ? `/shop/${encodeURIComponent(
      String(featuredRecord?.slug || featuredProduct.id || ""),
    )}`
    : "/shop";
  const featuredBgImage = featuredProduct
    ? String(
      featuredProduct.image ||
      featuredProduct.gridImage ||
      featuredProduct.listImage ||
      "/assets/img/home-9/shop-3.jpg",
    )
    : "/assets/img/home-9/shop-3.jpg";

  return (
    <div className="kbh-sidebar">
      <style jsx>{`
        .kbh-sidebar {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .kbh-sb-card {
          background: #ffffff;
          border: 1px solid #eceae4;
          border-radius: 20px;
          padding: 20px;
          box-shadow: 0 4px 18px rgba(0, 0, 0, 0.035);
        }

        .kbh-sb-header {
          width: 100%;
          background: transparent;
          border: none;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          text-align: left;
        }

        .kbh-sb-title {
          font-size: 17px;
          font-weight: 700;
          color: #111827;
        }

        .kbh-sb-chevron {
          font-size: 13px;
          color: #6b7280;
          transition: transform 0.25s ease, color 0.2s ease;
        }

        .kbh-sb-chevron.open {
          transform: rotate(180deg);
          color: #e64103;
        }

        .kbh-sb-body {
          margin-top: 16px;
          padding-top: 14px;
          border-top: 1px solid #f2f0eb;
        }

        .kbh-check-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .kbh-check-row {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 6px 8px;
          margin: 0 -8px;
          border-radius: 10px;
          cursor: pointer;
          transition: background-color 0.2s ease;
          user-select: none;
        }

        .kbh-check-row:hover {
          background-color: #faf8f5;
        }

        .kbh-check-input {
          position: absolute;
          opacity: 0;
          width: 0;
          height: 0;
        }

        .kbh-check-box {
          width: 18px;
          height: 18px;
          border-radius: 5px;
          border: 1.5px solid #d1d5db;
          background: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.2s ease;
          color: #ffffff;
          font-size: 11px;
        }

        .kbh-check-input:checked + .kbh-check-box {
          background: #e64103;
          border-color: #e64103;
        }

        .kbh-check-label {
          font-size: 14px;
          font-weight: 500;
          color: #374151;
          line-height: 1.35;
          flex: 1;
          min-width: 0;
        }

        .kbh-check-input:checked ~ .kbh-check-label {
          color: #111827;
          font-weight: 600;
        }

        /* Price Range Slider */
        .kbh-range-wrap {
          position: relative;
          height: 28px;
          display: flex;
          align-items: center;
          margin-bottom: 14px;
        }

        .kbh-range-base {
          position: relative;
          width: 100%;
          height: 5px;
          border-radius: 999px;
          background: #e5e7eb;
        }

        .kbh-range-fill {
          position: absolute;
          top: 0;
          height: 100%;
          border-radius: 999px;
          background: #e64103;
        }

        .kbh-range-input {
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 100%;
          margin: 0;
          background: transparent;
          pointer-events: none;
          -webkit-appearance: none;
          appearance: none;
          z-index: 2;
        }

        .kbh-range-input::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 999px;
          background: #ffffff;
          border: 2.5px solid #e64103;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.16);
          cursor: pointer;
          pointer-events: auto;
          transition: transform 0.15s ease;
        }

        .kbh-range-input::-webkit-slider-thumb:hover {
          transform: scale(1.12);
        }

        .kbh-range-input::-moz-range-thumb {
          width: 18px;
          height: 18px;
          border-radius: 999px;
          background: #ffffff;
          border: 2.5px solid #e64103;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.16);
          cursor: pointer;
          pointer-events: auto;
        }

        .kbh-price-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .kbh-price-text {
          font-size: 13px;
          color: #6b7280;
          margin: 0;
        }

        .kbh-price-text strong {
          color: #111827;
          font-weight: 700;
        }

        .kbh-apply-btn {
          padding: 8px 18px;
          border-radius: 999px;
          border: none;
          background: #e64103;
          color: #ffffff;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: background-color 0.2s ease, transform 0.2s ease;
        }

        .kbh-apply-btn:hover {
          background: #c93802;
          transform: translateY(-1px);
        }

        /* Background Image Banner Card */
        .kbh-banner-card {
          position: relative;
          border-radius: 22px;
          overflow: hidden;
          min-height: 480px;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 24px 22px;
          background-color: #161413;
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.14);
        }

        .kbh-banner-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: 0;
          transition: transform 0.5s ease;
        }

        .kbh-banner-card:hover .kbh-banner-bg {
          transform: scale(1.06);
        }

        .kbh-banner-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(15, 13, 12, 0.28) 0%,
            rgba(15, 13, 12, 0.72) 52%,
            rgba(12, 10, 9, 0.94) 100%
          );
          z-index: 1;
        }

        .kbh-banner-content {
          position: relative;
          z-index: 2;
          color: #ffffff;
        }

        .kbh-banner-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #ffffff;
          background: rgba(230, 65, 3, 0.9);
          padding: 5px 12px;
          border-radius: 999px;
          margin-bottom: 12px;
          line-height: 1.2;
        }

        .kbh-banner-title {
          margin: 0 0 8px;
          font-size: 20px;
          font-weight: 800;
          color: #ffffff;
          line-height: 1.28;
        }

        .kbh-banner-desc {
          margin: 0 0 16px;
          font-size: 13px;
          line-height: 1.5;
          color: #e5e7eb;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .kbh-banner-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding-top: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.16);
        }

        .kbh-banner-price {
          font-size: 18px;
          font-weight: 800;
          color: #ffffff;
        }

        .kbh-banner-cta {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          border-radius: 999px;
          background: #e64103;
          color: #ffffff;
          font-size: 12px;
          font-weight: 700;
          text-decoration: none;
          white-space: nowrap;
          transition: background-color 0.2s ease, transform 0.2s ease;
        }

        .kbh-banner-cta:hover {
          background: #c93802;
          color: #ffffff;
          transform: translateY(-1px);
        }
      `}</style>

      {/* Categories */}
      <div className="kbh-sb-card">
        {renderSectionHeader("categories", "Menu categories")}
        {openSections.categories && (
          <div className="kbh-sb-body">
            <div className="kbh-check-list">
              {categories.map((category) => {
                const checked = selectedCategories.includes(category.id);
                return (
                  <label className="kbh-check-row" key={category.id}>
                    <input
                      type="checkbox"
                      className="kbh-check-input"
                      checked={checked}
                      onChange={() => onCategoryToggle(category.id)}
                    />
                    <span className="kbh-check-box">
                      {checked && <i className="fa-solid fa-check" />}
                    </span>
                    <span className="kbh-check-label">{category.name}</span>
                  </label>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Brands */}
      {brands.length > 0 && (
        <div className="kbh-sb-card">
          {renderSectionHeader("brands", "Brands")}
          {openSections.brands && (
            <div className="kbh-sb-body">
              <div className="kbh-check-list">
                {brands.map((brand) => {
                  const checked = selectedBrands.includes(brand.id);
                  return (
                    <label className="kbh-check-row" key={brand.id}>
                      <input
                        type="checkbox"
                        className="kbh-check-input"
                        checked={checked}
                        onChange={() => onBrandToggle(brand.id)}
                      />
                      <span className="kbh-check-box">
                        {checked && <i className="fa-solid fa-check" />}
                      </span>
                      <span className="kbh-check-label">{brand.name}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Price Filter */}
      <div className="kbh-sb-card">
        {renderSectionHeader("price", "Filter by price")}
        {openSections.price && (
          <div className="kbh-sb-body">
            <div className="kbh-range-wrap">
              <div className="kbh-range-base">
                <div
                  className="kbh-range-fill"
                  style={{
                    left: `${minPercent}%`,
                    width: `${Math.max(0, maxPercent - minPercent)}%`,
                  }}
                />
              </div>
              <input
                type="range"
                min={0}
                max={sliderMax}
                value={safeMin}
                aria-label="Minimum price"
                className="kbh-range-input"
                onChange={(event) =>
                  onPriceMinChange(Math.min(Number(event.target.value), safeMax))
                }
              />
              <input
                type="range"
                min={0}
                max={sliderMax}
                value={safeMax}
                aria-label="Maximum price"
                className="kbh-range-input"
                onChange={(event) =>
                  onPriceMaxChange(Math.max(Number(event.target.value), safeMin))
                }
              />
            </div>

            <div className="kbh-price-footer">
              <p className="kbh-price-text">
                Price:{" "}
                <strong>
                  ${safeMin} – ${safeMax}
                </strong>
              </p>
              <button
                type="button"
                className="kbh-apply-btn"
                onClick={onPriceApply}
              >
                Filter
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Background Image Banner Card */}
      {featuredProduct && (
        <div className="kbh-banner-card">
          <img
            src={featuredBgImage}
            alt={featuredProduct.name}
            className="kbh-banner-bg"
          />
          <div className="kbh-banner-overlay" />

          <div className="kbh-banner-content">
            <span className="kbh-banner-badge">
              <i className="fa-solid fa-fire-flame-curved" /> Chef&apos;s Pick
            </span>
            <h3 className="kbh-banner-title">{featuredProduct.name}</h3>
            <p className="kbh-banner-desc">{featuredProduct.description}</p>
            <div className="kbh-banner-footer">
              <span className="kbh-banner-price">
                {formatPrice(featuredProduct.price)}
              </span>
              <Link href={featuredHref} className="kbh-banner-cta">
                View Dish <i className="fa-solid fa-arrow-right" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}