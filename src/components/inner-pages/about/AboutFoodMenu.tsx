"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiRequest, unwrapData } from "@/lib/api";
import {
  formatPrice,
  mapApiProduct,
  type CatalogProduct,
  type ShopCategory,
} from "@/components/shop/products";

export default function AboutFoodMenu() {
  const [products, setProducts] = useState<CatalogProduct[]>([]);
  const [categories, setCategories] = useState<ShopCategory[]>([]);
  const [activeCategoryId, setActiveCategoryId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    void Promise.all([
      apiRequest<unknown>("products?per_page=50&include=variants"),
      apiRequest<unknown>("categories"),
    ])
      .then(([productPayload, categoryPayload]) => {
        if (cancelled) return;
        const categoryRows = unwrapData<unknown[]>(categoryPayload);
        const mappedCategories: ShopCategory[] = Array.isArray(categoryRows)
          ? categoryRows.map((value) => {
              const category = value as Record<string, unknown>;
              return {
                id: String(category.id ?? category.slug ?? ""),
                slug: String(category.slug ?? category.id ?? ""),
                name: String(category.name ?? "Category"),
                description: String(category.description ?? ""),
              };
            })
          : [];
        const productRows = unwrapData<unknown[]>(productPayload);
        setCategories(mappedCategories);
        setProducts(
          Array.isArray(productRows)
            ? productRows.map((row) => mapApiProduct(row, mappedCategories))
            : [],
        );
        setActiveCategoryId(mappedCategories[0]?.id ?? "");
      })
      .catch((apiError: unknown) => {
        if (!cancelled) {
          setError(
            apiError instanceof Error
              ? apiError.message
              : "Could not load the current menu.",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const activeCategory = categories.find(
    (category) => category.id === activeCategoryId,
  );
  const activeProducts = products
    .filter((product) => product.categoryId === activeCategoryId)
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
            Discover our products
          </h2>
          <div className="sec-line mt-3 mb-4">
            <img src="/assets/img/home-1/sec-line.png" alt="" />
          </div>
        </div>
        {error && <p role="alert" className="text-center">{error}</p>}
        <div className="best-food-menu-wrapper-3">
          <div className="row g-4">
            <div className="col-xl-3 col-lg-6 col-md-6 order-1">
              {products[0] && (
                <div className="food-menu-image">
                  <img src={products[0].image} alt={products[0].name} />
                </div>
              )}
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
                    id={`${activeCategory?.id ?? "menu"}-panel`}
                    role="tabpanel"
                    aria-labelledby={`${activeCategory?.id ?? "menu"}-tab`}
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
                      {!loading && activeProducts.length === 0 && (
                        <p>
                          {activeCategory
                            ? "No published products in this category."
                            : "No published categories or products are available."}
                        </p>
                      )}
                      {loading && <p>Loading menu...</p>}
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
              {products[1] && (
                <div className="food-menu-image-2">
                  <img src={products[1].image} alt={products[1].name} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
