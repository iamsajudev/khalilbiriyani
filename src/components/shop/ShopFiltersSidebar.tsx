"use client";

import Link from "next/link";
import { useState, type KeyboardEvent } from "react";
import { useShop } from "./ShopProvider";
import type { ShopProduct } from "./products";

const categories = [
  "Burger",
  "Pizza",
  "Sandwich",
  "Spaghetti",
  "Hot Drinks",
  "Uncategorized",
  "French Fries",
  "Sushi",
  "Burrito",
];

const bestSellers: Array<{
  product: ShopProduct;
  image: string;
}> = [
  { product: { id: "seller-hot-chicken-nuggets", name: "Hot Chicken Nuggets", price: 14.9, image: "/assets/img/home-2/best-menu-1.png" }, image: "/assets/img/home-2/best-menu-1.png" },
  { product: { id: "seller-grilled-chicken-sub", name: "Grilled Chicken Sub", price: 14.9, image: "/assets/img/home-2/best-menu-2.png" }, image: "/assets/img/home-2/best-menu-2.png" },
  { product: { id: "seller-deluxe-club-sandwich", name: "Deluxe Club Sandwich", price: 14.9, image: "/assets/img/home-2/best-menu-3.png" }, image: "/assets/img/home-2/best-menu-3.png" },
  { product: { id: "seller-cheesy-garlic-bread", name: "Cheesy Garlic Bread", price: 14.9, image: "/assets/img/home-2/best-menu-4.png" }, image: "/assets/img/home-2/best-menu-4.png" },
  { product: { id: "seller-happy-lunch-combo", name: "Happy Lunch Combo", price: 14.9, image: "/assets/img/home-2/best-menu-5.png" }, image: "/assets/img/home-2/best-menu-5.png" },
];

type ShopFiltersSidebarProps = {
  selectedCategories: string[];
  onCategoryToggle: (category: string) => void;
  priceMin: number;
  priceMax: number;
  onPriceMinChange: (value: number) => void;
  onPriceMaxChange: (value: number) => void;
  onPriceApply: () => void;
};

export default function ShopFiltersSidebar({
  selectedCategories,
  onCategoryToggle,
  priceMin,
  priceMax,
  onPriceMinChange,
  onPriceMaxChange,
  onPriceApply,
}: ShopFiltersSidebarProps) {
  const [openSections, setOpenSections] = useState({
    categories: true,
    price: true,
    bestSellers: true,
  });
  const { addToCart } = useShop();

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

  return (
    <div className="shop-sidebar-area">
      <div className={`shop-sidebar-item${openSections.categories ? " active" : ""}`}>
        <div
          className="sidebar-header"
          role="button"
          tabIndex={0}
          aria-expanded={openSections.categories}
          onClick={() => toggleSection("categories")}
          onKeyDown={(event) => handleHeaderKeyDown(event, "categories")}
        >
          <div className="head-title">Product Categories</div>
          <i className="fas fa-chevron-down toggle-icon" />
        </div>
        <div className="sidebar-content">
          <div className="sidebar-inner">
            <div className="checkbox-group">
              {categories.map((category) => (
                <label className="custom-checkbox" key={category}>
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(category)}
                    onChange={() => onCategoryToggle(category)}
                  />
                  <span className="checkmark" />
                  {category}
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className={`shop-sidebar-item${openSections.price ? " active" : ""}`}>
        <div
          className="sidebar-header"
          role="button"
          tabIndex={0}
          aria-expanded={openSections.price}
          onClick={() => toggleSection("price")}
          onKeyDown={(event) => handleHeaderKeyDown(event, "price")}
        >
          <div className="head-title">Filter by price</div>
          <i className="fas fa-chevron-down toggle-icon" />
        </div>
        <div className="sidebar-content">
          <div className="sidebar-inner">
            <div className="price-filter-widget">
              <div className="slider-wrapper">
                <div className="slider-track" />
                <input
                  type="range"
                  min="0"
                  max="500"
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
                  max="500"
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
      <div className={`shop-sidebar-item${openSections.bestSellers ? " active" : ""}`}>
        <div
          className="sidebar-header"
          role="button"
          tabIndex={0}
          aria-expanded={openSections.bestSellers}
          onClick={() => toggleSection("bestSellers")}
          onKeyDown={(event) => handleHeaderKeyDown(event, "bestSellers")}
        >
          <div className="head-title">Best Seller Item</div>
          <i className="fas fa-chevron-down toggle-icon" />
        </div>
        <div className="sidebar-content">
          <div className="sidebar-inner">
            <ul className="post-inner">
              {bestSellers.map(({ product, image }) => (
                <li key={product.id}>
                  <div className="thumb">
                    <img src={image} alt="img" />
                  </div>
                  <div className="content">
                    <div className="star">
                      <i className="fa-etch fa-solid fa-star" />
                      <i className="fa-etch fa-solid fa-star" />
                      <i className="fa-etch fa-solid fa-star" />
                      <i className="fa-etch fa-solid fa-star" />
                      <i className="fa-light fa-star" />
                    </div>
                    <h2 className="title">{product.name}</h2>
                    <div className="price-list">
                      <span>£14.90</span>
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
      </div>
      <div
        className="shop-sidebar-inner-banner bg-cover"
        style={{ backgroundImage: "url('/assets/img/inner/banner-bg.jpg')" }}
      >
        <div className="content">
          <div className="title">Special Biryani</div>
          <div className="text">PHENOMENON BURGER TASTE</div>
          <div className="price-items">
            <span>$19.99</span>
            <del>$39.99</del>
          </div>
          <Link href="/shop-details" className="theme-btn small-btn">
            Order Now <i className="fa-solid fa-basket-shopping" />
          </Link>
        </div>
        <div className="rice-image">
          <img src="/assets/img/inner/rice.png" alt="img" />
        </div>
      </div>
    </div>
  );
}
