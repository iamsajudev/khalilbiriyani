"use client";

import Link from "next/link";
import { useState } from "react";
import {
  catalogProducts,
  categories,
  formatPrice,
} from "@/components/shop/products";

export default function Index4FoodCategories() {
  const [activeCategoryId, setActiveCategoryId] = useState("biryanis");
  const activeProducts = catalogProducts.filter(
    (product) => product.categoryId === activeCategoryId,
  );

  return (
    <section className="food-category-section-4 section-padding fix">
      <div className="container">
        <div className="section-title text-center">
          <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
            KhalilBiriyani Menu
          </span>
          <h2 className="tx-title sec_title tz-itm-title tz-itm-anim">
            Flavors from Our Kitchen
          </h2>
          <div className="sec-line mt-3 mb-4">
            <img src="/assets/img/home-1/sec-line.png" alt="" />
          </div>
          <p>
            Explore traditional Bangladeshi favorites, prepared with fragrant
            spices and quality ingredients.
          </p>
          <ul className="nav" role="tablist" aria-label="Menu categories">
            {categories.map((category) => {
              const isActive = activeCategoryId === category.id;
              const tabId = `category-tab-${category.id}`;

              return (
                <li className="nav-item" key={category.id}>
                  <button
                    type="button"
                    id={tabId}
                    className={`nav-link${isActive ? " active" : ""}`}
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`category-panel-${category.id}`}
                    onClick={() => setActiveCategoryId(category.id)}
                  >
                    {category.name}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="tab-content">
          <div
            id={`category-panel-${activeCategoryId}`}
            className="tab-pane fade show active"
            role="tabpanel"
            aria-labelledby={`category-tab-${activeCategoryId}`}
          >
            <div className="row">
              {activeProducts.map((product) => (
                <div
                  className="col-xxl-3 col-xl-4 col-lg-4 col-md-6"
                  key={product.id}
                >
                  <article className="food-category-items-4">
                    <div className="shape" aria-hidden="true">
                      <svg
                        width="292"
                        height="162"
                        viewBox="0 0 292 162"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z"
                          fill="#F4F1EA"
                        />
                      </svg>
                    </div>
                    <div className="icon">
                      <Link
                        href="/shop"
                        aria-label={`Browse ${product.name} in the menu`}
                      >
                        <i className="fa-solid fa-plus" />
                      </Link>
                      <div className="frame">
                        <img src="/assets/img/home-4/frame.png" alt="" />
                      </div>
                    </div>
                    <div className="thumb">
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                      />
                    </div>
                    <div className="content">
                      <h3 className="title">
                        <Link href="/shop">{product.name}</Link>
                      </h3>
                      <p>{product.description}</p>
                      <div className="pricing-item">
                        <span className="price">{formatPrice(product.price)}</span>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
              {activeProducts.length === 0 && (
                <p className="text-center">More dishes in this category soon.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
