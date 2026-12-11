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
};

export default function CategorySection() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    void apiRequest<unknown>("categories")
      .then((payload) => {
        if (cancelled) return;
        const rows = unwrapData<unknown[]>(payload);
        setCategories(
          Array.isArray(rows)
            ? rows.map((value) => {
                const category = value as Record<string, unknown>;
                return {
                  id: String(category.id ?? category.slug ?? ""),
                  slug: String(category.slug ?? category.id ?? ""),
                  name: String(category.name ?? "Category"),
                  description: String(category.description ?? ""),
                  image: String(
                    category.image_url ??
                      category.thumbnail_url ??
                      category.banner_url ??
                      "/logo-main.svg",
                  ),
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

        {error && <p role="alert" className="text-center">{error}</p>}

        <div className="row g-4">
          {featuredCategory && (
            <div className="col-xl-4">
              <div className="shop-category-rights-9 position-relative">
                <div className="thumb">
                  <img
                    src={featuredCategory.image}
                    alt={featuredCategory.name}
                    className="img-fluid"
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
                {categories.slice(featuredCategory ? 1 : 0).map((category, index) => (
                  <div
                    className="col-xl-3 col-lg-4 col-md-6"
                    data-wow-delay={`.${(((index + 1) % 4) + 1) * 2}s`}
                    key={category.id}
                  >
                    <div className="shop-category-box-9 position-relative">
                      <div className="thumb">
                        <img
                          src={category.image}
                          alt={category.name}
                          className="img-fluid"
                        />
                      </div>
                      <div className="cate-content">
                        <div className="content">
                          <h2 className="title">{category.name}</h2>
                          <p>{category.description}</p>
                        </div>
                        <Link
                          href={`/shop?category=${encodeURIComponent(category.id)}`}
                          className="icon stretched-link"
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
