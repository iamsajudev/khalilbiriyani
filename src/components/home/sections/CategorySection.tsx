"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiRequest, unwrapData } from "@/lib/api";

type Category = {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
};

function getCategoryBadgeText(count: number): string {
  if (count > 0) {
    return `${count} ${count === 1 ? "Dish" : "Dishes"}`;
  }
  return "Chef Specials";
}

export default function CategorySection() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    Promise.all([
      apiRequest<unknown>("categories"),
      apiRequest<unknown>("products").catch(() => null),
    ])
      .then(([categoriesPayload, productsPayload]) => {
        if (cancelled) return;

        const categoryRows = unwrapData<unknown[]>(categoriesPayload);
        const productRows = productsPayload
          ? unwrapData<unknown[]>(productsPayload)
          : [];

        const fallbackCounts = new Map<string, number>();
        if (Array.isArray(productRows)) {
          for (const item of productRows) {
            const product = item as Record<string, unknown>;
            const nestedCategory = product.category as
              | Record<string, unknown>
              | undefined;
            const catKey = String(
              product.category_id ??
                product.categoryId ??
                nestedCategory?.id ??
                product.category_slug ??
                nestedCategory?.slug ??
                "",
            );
            if (catKey) {
              fallbackCounts.set(catKey, (fallbackCounts.get(catKey) ?? 0) + 1);
            }
          }
        }

        setCategories(
          Array.isArray(categoryRows)
            ? categoryRows.map((value) => {
                const category = value as Record<string, unknown>;
                const id = String(category.id ?? category.slug ?? "");
                const slug = String(category.slug ?? category.id ?? "");

                const apiCount =
                  category.products_count ??
                  category.product_count ??
                  category.items_count ??
                  category.count;

                const resolvedCount =
                  apiCount !== undefined && apiCount !== null
                    ? Number(apiCount) || 0
                    : fallbackCounts.get(id) ?? fallbackCounts.get(slug) ?? 0;

                return {
                  id,
                  slug,
                  name: String(category.name ?? "Category"),
                  description: String(category.description ?? ""),
                  image: String(
                    category.image_url ??
                      category.thumbnail_url ??
                      category.banner_url ??
                      "/logo-main.svg",
                  ),
                  productCount: resolvedCount,
                };
              })
            : [],
        );
      })
      .catch((apiError: unknown) => {
        if (!cancelled) {
          setError(
            apiError instanceof Error
              ? apiError.message
              : "Could not load menu categories.",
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

  const featuredCategory = categories[0];

  return (
    <section className="shop-category-section-9 section-padding bg-white">
      <style jsx>{`
        .category-card-anim {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .category-card-anim:hover {
          transform: translateY(-6px);
          box-shadow: 0 14px 30px rgba(0, 0, 0, 0.08);
        }
        .category-thumb-wrap {
          overflow: hidden;
          border-radius: 12px;
        }
        .category-zoom-img {
          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }
        .category-card-anim:hover .category-zoom-img {
          transform: scale(1.08);
        }
        .category-arrow-btn {
          transition: transform 0.3s ease, background-color 0.3s ease, color 0.3s ease;
        }
        .category-card-anim:hover .category-arrow-btn {
          transform: translateX(4px);
        }
      `}</style>

      <div className="shape-1 d-none d-xxl-block float-bob-x">
        <img src="/assets/img/home-9/shape-8.png" alt="" />
      </div>
      <div className="shape-2 d-none d-xxl-block float-bob-y">
        <img src="/assets/img/home-9/shape-9.png" alt="" />
      </div>
      <div className="shape-3 d-none d-xxl-block">
        <img src="/assets/img/home-9/shape-10.png" alt="" />
      </div>
      <div className="shape-4 d-none d-xxl-block">
        <img src="/assets/img/home-9/shape-11.png" alt="" />
      </div>
      <div className="bottom-shape">
        <img src="/assets/img/home-9/bottom-shapes.png" alt="" />
      </div>

      <div className="container container-9">
        <div className="section-title text-center style-9">
          <span className="sub-title style-9 tz-sub-tilte tz-sub-anim tx-subTitle">
            Menu categories
          </span>
          <h2 className="tx-title sec_title tz-itm-title tz-itm-anim">
            Explore our menu
          </h2>
        </div>
        <div className="bg-leyar">
          <img src="assets/img/home-9/cate-bg.png" alt="" />
        </div>
        {error && (
          <p role="alert" className="text-center">
            {error}
          </p>
        )}

        <div className="row g-4">
          {featuredCategory && (
            <div className="col-xl-4">
              <div className="shop-category-rights-9 category-card-anim position-relative">
                <div className="thumb category-thumb-wrap">
                  <img
                    src={featuredCategory.image}
                    alt={featuredCategory.name}
                    className="img-fluid category-zoom-img"
                  />
                  <div className="content">
                    <h2>{featuredCategory.name}</h2>
                    <p className="text">{featuredCategory.description}</p>
                    <Link
                      href={`/shop?category=${encodeURIComponent(featuredCategory.id)}`}
                      className="theme-btn stretched-link"
                    >
                      Explore category <i className="fa-light fa-arrow-up-right" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className={featuredCategory ? "col-xl-8" : "col-12"}>
            {loading ? (
              <p className="text-center">Loading categories...</p>
            ) : categories.length === 0 && !error ? (
              <p className="text-center">No published categories available.</p>
            ) : (
              <div className="row g-4">
                {categories
                  .slice(featuredCategory ? 1 : 0)
                  .map((category, index) => (
                    <div
                      className="col-xl-3 col-lg-4 col-md-6"
                      data-wow-delay={`.${(((index + 1) % 4) + 1) * 2}s`}
                      key={category.id}
                    >
                      <div className="shop-category-box-9 category-card-anim position-relative">
                        <div className="thumb category-thumb-wrap">
                          <img
                            src={category.image}
                            alt={category.name}
                            className="img-fluid category-zoom-img"
                          />
                        </div>
                        <div className="cate-content">
                          <div className="content">
                            <h2 className="title">{category.name}</h2>
                            {category.description && <p>{category.description}</p>}
                            <p>
                              <b>{getCategoryBadgeText(category.productCount)}</b>
                            </p>
                          </div>
                          <Link
                            href={`/shop?category=${encodeURIComponent(category.id)}`}
                            className="icon category-arrow-btn stretched-link"
                            aria-label={`Explore ${category.name}`}
                          >
                            <i className="fa-regular fa-arrow-right" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>

        <div className="text-center mt-4">
          <Link href="/shop" className="theme-btn">
            View Full Menu <i className="fa-light fa-arrow-up-right" />
          </Link>
        </div>
      </div>
    </section>
  );
}