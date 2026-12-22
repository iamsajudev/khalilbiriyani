"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { apiRequest, unwrapData } from "@/lib/api";
import { mapApiProduct, type CatalogProduct } from "@/components/shop/products";

type CardProps = {
  product?: CatalogProduct | null;
  index?: number;
};

function getVisitSeed(): number {
  if (typeof window === "undefined") return 0;
  try {
    const key = "kbh_menu_visit_seed";
    const existing = window.sessionStorage.getItem(key);
    if (existing) {
      const parsed = Number(existing);
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    }

    const nextSeed = Math.floor(Math.random() * 1_000_000) + 1;
    window.sessionStorage.setItem(key, String(nextSeed));
    return nextSeed;
  } catch {
    return Math.floor(Math.random() * 1_000_000) + 1;
  }
}

function seededShuffle<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let state = seed % 2147483647;
  if (state <= 0) state += 2147483646;

  for (let i = arr.length - 1; i > 0; i -= 1) {
    state = (state * 16807) % 2147483647;
    const j = state % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function MenuProductCard({ product, index = 0 }: CardProps) {
  const [liked, setLiked] = useState(false);

  if (!product) return null;

  const p = product as unknown as Record<string, unknown>;
  const id = String(p.id ?? p.slug ?? "");
  const slug = String(p.slug ?? p.id ?? "");
  const name = String(p.name ?? p.title ?? "Signature Dish");
  const imageSrc = String(
    p.image_url ??
      p.image ??
      p.thumbnail_url ??
      "/assets/img/home-9/shop-3.jpg",
  );
  const categoryLabel = String(
    p.category_name ??
      p.categoryName ??
      (typeof p.category === "object" && p.category !== null
        ? (p.category as Record<string, unknown>).name
        : p.category) ??
      "Special",
  );
  const rawPrice = Number(p.price ?? p.base_price ?? p.sale_price ?? 12.99);
  const formattedPrice = Number.isFinite(rawPrice)
    ? rawPrice.toFixed(2)
    : "12.99";
  const productHref =
    slug || id ? `/shop/${encodeURIComponent(slug || id)}` : "/shop";

  const delayClass = `.${(((index % 4) + 1) * 2).toString()}s`;

  return (
    <div
      className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp"
      data-wow-delay={delayClass}
      style={{ visibility: "visible" }}
    >
      <div className="popular-shop-card-items-9 kbh-popular-card h-100">
        <div className="thumb">
          <Link href={productHref} className="d-block w-100 h-100">
            <img src={imageSrc} alt={name} className="w-100 d-block" />
          </Link>

          <div className="popular-tag">
            <i className="fa-solid fa-bolt" /> {categoryLabel}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              setLiked((prev) => !prev);
            }}
            aria-label={`Save ${name} to wishlist`}
            className="heart-tag"
          >
            <i
              className={liked ? "fa-solid fa-heart" : "fa-regular fa-heart"}
            />
          </button>
        </div>

        <div className="content">
          <h3 className="title text-truncate" title={name}>
            <Link href={productHref} className="d-block text-truncate">
              {name}
            </Link>
          </h3>

          <p className="text">
            <img src="/assets/img/home-9/location.png" alt="img" /> 167-20
            Hillside Ave, NY
          </p>

          <ul>
            <li>
              <img src="/assets/img/home-9/icon-2.png" alt="" />
              Fresh Daily
            </li>
            <li>
              <i className="fa-solid fa-star" />
              4.8 <span>(1.5K)</span>
            </li>
          </ul>

          <div className="price-items">
            <div className="cont">
              <p>PRICE</p>
              <div className="price">${formattedPrice}</div>
            </div>
            <Link href={productHref} className="theme-btn">
              Order Now
            </Link>
          </div>

          <Link
            href="/cart"
            className="cart-icon"
            aria-label={`Add ${name} to cart`}
          >
            <i className="fa-sharp fa-regular fa-cart-shopping" />
          </Link>
        </div>

        <div className="line-1">
          <img src="/assets/img/home-9/line-bottom.png" alt="img" />
        </div>
      </div>
    </div>
  );
}

function extractProductsList(payload: unknown): unknown[] {
  const unwrapped = unwrapData<unknown>(payload);
  if (Array.isArray(unwrapped)) return unwrapped;
  if (unwrapped && typeof unwrapped === "object") {
    const rec = unwrapped as Record<string, unknown>;
    if (Array.isArray(rec.data)) return rec.data;
    if (Array.isArray(rec.products)) return rec.products;
    if (Array.isArray(rec.items)) return rec.items;
  }
  return [];
}

export default function MenuHighlightsSection() {
  const [products, setProducts] = useState<CatalogProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [visitSeed, setVisitSeed] = useState<number>(0);

  useEffect(() => {
    setVisitSeed(getVisitSeed());
  }, []);

  useEffect(() => {
    let cancelled = false;

    void apiRequest<unknown>("products?per_page=50&include=variants")
      .then((payload) => {
        if (cancelled) return;
        const rows = extractProductsList(payload);
        const mapped = rows
          .filter((row) => row !== null && row !== undefined)
          .map((row) => mapApiProduct(row))
          .filter((item): item is CatalogProduct => Boolean(item));

        setProducts(mapped);
      })
      .catch((apiError: unknown) => {
        if (!cancelled) {
          setError(
            apiError instanceof Error
              ? apiError.message
              : "Could not load products from the storefront.",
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

  const visibleProducts = useMemo(() => {
    if (!products.length) return [];

    const featuredProducts = products.filter((product) =>
      Boolean(product?.featured),
    );
    const nonFeaturedProducts = products.filter(
      (product) => !product?.featured,
    );

    const shuffledFeatured = seededShuffle(featuredProducts, visitSeed);
    const shuffledOthers = seededShuffle(nonFeaturedProducts, visitSeed + 97);

    const pool =
      shuffledFeatured.length >= 8
        ? shuffledFeatured
        : [...shuffledFeatured, ...shuffledOthers];

    return pool.slice(0, 8);
  }, [products, visitSeed]);

  return (
    <section className="menu-highlight-section section-padding kbh-menu-section">
      <style jsx>{`
        .kbh-menu-section {
          background-color: #f9f8f6;
          position: relative;
          overflow: hidden;
          margin-top: -5px;
        }

        .kbh-menu-eyebrow {
          display: block;
          color: #e64103;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          font-size: 13px;
          margin-bottom: 8px;
        }

        .kbh-menu-heading {
          font-size: 36px;
          font-weight: 800;
          color: #111827;
          margin: 0;
        }

        .kbh-popular-card {
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.35s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }

        .kbh-popular-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 32px rgba(0, 0, 0, 0.08);
        }

        .kbh-popular-card .thumb {
          overflow: hidden;
          position: relative;
        }

        .kbh-popular-card .thumb img {
          height: 200px;
          object-fit: cover;
          transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }

        .kbh-popular-card:hover .thumb img {
          transform: scale(1.07);
        }

        .kbh-popular-card .heart-tag {
          border: none;
          cursor: pointer;
          transition: transform 0.25s ease, background-color 0.25s ease,
            color 0.25s ease;
        }

        .kbh-popular-card .heart-tag:hover {
          transform: scale(1.12);
        }
      `}</style>

      <div
        className="container container-9 position-relative"
        style={{ zIndex: 2 }}
      >
        <div className="text-center mb-5">
          <span className="kbh-menu-eyebrow">Storefront menu</span>
          <h2 className="kbh-menu-heading">Featured products</h2>
        </div>

        {error && (
          <p role="alert" className="text-center text-danger mb-4">
            {error}
          </p>
        )}

        {loading ? (
          <p className="text-center py-4">Loading products...</p>
        ) : visibleProducts.length ? (
          <div className="row g-4">
            {visibleProducts.map((product, idx) => (
              <MenuProductCard
                key={String(product.id ?? idx)}
                product={product}
                index={idx}
              />
            ))}
          </div>
        ) : (
          <p className="text-center py-4">
            No published products are available in the storefront.
          </p>
        )}

        <div className="text-center mt-5">
          <Link href="/shop" className="theme-btn">
            View Full Menu <i className="fa-light fa-arrow-up-right" />
          </Link>
        </div>
      </div>
    </section>
  );
}