"use client";

import Link from "next/link";
import { useState } from "react";
import { catalogProducts, categories, formatPrice } from "@/components/shop/products";

export default function Index3FoodMenu() {
  const [activeCategoryId, setActiveCategoryId] = useState(categories[0]?.id ?? "");
  const activeCategory =
    categories.find((category) => category.id === activeCategoryId) ??
    categories[0];
  const activeProducts = catalogProducts
    .filter((product) => product.categoryId === activeCategory?.id)
    .slice(0, 4);

  return (
    <section className="food-menu-section-3 section-padding fix">
      <div className="right-shape">
        <img src="/assets/img/home-3/tara-2.png" alt="" />
      </div>
      <div className="right-shape-2">
        <img src="/assets/img/home-3/food-shape-6.png" alt="" />
      </div>
      <div className="container">
        <div className="section-title text-center mb-0">
          <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
            Our menu
          </span>
          <h2 className="tx-title sec_title tz-itm-title tz-itm-anim">
            Discover Khalil&apos;s flavors
          </h2>
          <div className="sec-line mt-3 mb-4">
            <img src="/assets/img/home-1/sec-line.png" alt="" />
          </div>
        </div>
        <div className="best-food-menu-wrapper-3">
          <div className="row g-4">
            <div className="col-xl-3 col-lg-6 col-md-6 order-1">
              <div className="food-menu-image">
                <img
                  src={catalogProducts[0]?.image ?? "/assets/img/home-3/food-menu.jpg"}
                  alt={catalogProducts[0]?.name ?? "Biryani"}
                />
              </div>
            </div>
            <div className="col-xl-6 col-12 order-3 order-xl-2">
              <div className="food-menu-mid-item">
                <ul className="nav" role="tablist" aria-label="Menu categories">
                  {categories.map((category) => (
                    <li className="nav-item" key={category.id}>
                      <button
                        id={`${category.id}-tab`}
                        type="button"
                        role="tab"
                        aria-controls={`${category.id}-panel`}
                        aria-selected={activeCategoryId === category.id}
                        onClick={() => setActiveCategoryId(category.id)}
                        className={`nav-link${activeCategoryId === category.id ? " active" : ""}`}
                      >
                        {category.name}
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="tab-content">
                  <div
                    id={`${activeCategory?.id}-panel`}
                    role="tabpanel"
                    aria-labelledby={`${activeCategory?.id}-tab`}
                    className="tab-pane fade show active"
                  >
                    <div className="food-menu-items-3">
                      {activeProducts.map((product) => (
                        <article className="food-menu-itemss" key={product.id}>
                          <div className="thumb">
                            <img src={product.image} alt={product.name} />
                          </div>
                          <div className="content">
                            <h3 className="title">
                              <Link href={`/shop-details?product=${product.id}`}>
                                {product.name}
                              </Link>
                            </h3>
                            <p>{product.description}</p>
                            <span className="price">{formatPrice(product.price)}</span>
                          </div>
                        </article>
                      ))}
                      {activeProducts.length === 0 && (
                        <p>No dishes are listed in this category yet.</p>
                      )}
                      <div className="food-button">
                        <Link href="/shop" className="theme-btn small-btn">
                          View full menu
                          <i className="fa-regular fa-arrow-up-right" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-lg-6 col-md-6 order-2 order-xl-3">
              <div className="food-menu-image-2">
                <img
                  src={catalogProducts[1]?.image ?? "/assets/img/home-3/food-menu-2.jpg"}
                  alt={catalogProducts[1]?.name ?? "Traditional dish"}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
