"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useShop } from "./ShopProvider";
import { mapApiProduct } from "./products";
import { apiRequest, unwrapData } from "@/lib/api";
import type { CatalogProduct } from "./products";

export type ApiProductCategory = {
  id: number | string;
  name: string;
  slug: string;
};

export type ApiProductVariant = {
  id: number;
  sku?: string | null;
  regular_price_minor?: string | number | null;
  sale_price_minor?: string | number | null;
  effective_price_minor?: string | number | null;
  weight_grams?: number | null;
  barcode?: string | null;
  image_media_id?: number | null;
  image_url?: string | null;
  in_stock?: boolean;
  attributes?: Array<{ name?: string; value?: string }>;
  components?: unknown[];
};

export type ApiProductImage = {
  id?: number | string;
  url: string;
  alt?: string | null;
  is_primary?: boolean;
  sort_order?: number;
};

export type ApiProductShipping = {
  weight_grams?: number | null;
  length_mm?: number | null;
  width_mm?: number | null;
  height_mm?: number | null;
  free_shipping?: boolean;
};

export type ApiProductSeo = {
  meta_title?: string | null;
  meta_description?: string | null;
  og_title?: string | null;
  og_description?: string | null;
  canonical_url?: string | null;
  robots?: string | null;
};

export type ApiProductDetail = {
  id: number | string;
  name: string;
  slug?: string;
  type?: string;
  short_description?: string | null;
  description_html?: string | null;
  description?: string | null;
  is_featured?: boolean;
  product_template?: string | null;
  primary_category_id?: number | null;
  badges?: unknown[];
  collections?: unknown[];
  available_from?: string | null;
  available_until?: string | null;
  minimum_age?: number | null;
  min_order_quantity?: number | null;
  max_order_quantity?: number | null;
  price_display?: string | null;
  translations?: {
    bn?: {
      name?: string | null;
      description?: string | null;
    };
  };
  specifications?: Array<{ label?: string; name?: string; value?: string }>;
  video_url?: string | null;
  ar_asset_url?: string | null;
  shipping?: ApiProductShipping | null;
  alternative_products?: unknown[];
  related_products?: unknown[];
  brand?: { id?: number | string; name?: string; slug?: string } | null;
  categories?: ApiProductCategory[];
  variants?: ApiProductVariant[];
  primary_image?: ApiProductImage | null;
  gallery?: ApiProductImage[];
  tags?: string[];
};

export type ApiProductDetailResponse = {
  data?: ApiProductDetail;
  seo?: ApiProductSeo;
} & ApiProductDetail;

const tabs = [
  { id: "description", label: "Description" },
  { id: "information", label: "Product information" },
  { id: "reviews", label: "Reviews" },
] as const;

function parseUsdNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === "string") {
    const cleaned = value.replace(/[^0-9.-]/g, "");
    if (!cleaned) return null;
    const parsed = Number(cleaned);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function formatUsd(value: unknown): string {
  const num = parseUsdNumber(value);
  if (num === null) return "$0.00";
  return `$${num.toFixed(2)}`;
}

function sanitizeHtml(rawHtml: string): string {
  return rawHtml
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/\son\w+="[^"]*"/gi, "")
    .replace(/\son\w+='[^']*'/gi, "");
}

function extractApiDetail(payload: unknown): {
  detail?: ApiProductDetail;
  seo?: ApiProductSeo;
} {
  const root =
    payload && typeof payload === "object"
      ? (payload as ApiProductDetailResponse)
      : undefined;
  const unwrapped = unwrapData<unknown>(payload);
  const candidate = Array.isArray(unwrapped) ? unwrapped[0] : unwrapped;

  if (candidate && typeof candidate === "object") {
    const rec = candidate as Record<string, unknown>;
    if (rec.data && typeof rec.data === "object") {
      return {
        detail: rec.data as ApiProductDetail,
        seo: (rec.seo as ApiProductSeo | undefined) ?? root?.seo,
      };
    }
    return {
      detail: candidate as ApiProductDetail,
      seo: (rec.seo as ApiProductSeo | undefined) ?? root?.seo,
    };
  }

  if (root?.data && typeof root.data === "object") {
    return { detail: root.data, seo: root.seo };
  }

  return { detail: undefined, seo: root?.seo };
}

function getGalleryImages(
  product: CatalogProduct,
  detail?: ApiProductDetail,
): Array<{ url: string; alt: string }> {
  const list: Array<{ url: string; alt: string }> = [];
  const seen = new Set<string>();

  const pushUrl = (url?: unknown, alt?: unknown) => {
    if (typeof url !== "string") return;
    const trimmed = url.trim();
    if (!trimmed || seen.has(trimmed)) return;
    seen.add(trimmed);
    list.push({
      url: trimmed,
      alt:
        typeof alt === "string" && alt.trim()
          ? alt.trim()
          : detail?.name || product.name || "Dish image",
    });
  };

  pushUrl(detail?.primary_image?.url, detail?.primary_image?.alt);
  pushUrl(product.image, product.name);
  pushUrl(product.gridImage, product.name);
  pushUrl(product.listImage, product.name);

  if (Array.isArray(detail?.gallery)) {
    for (const item of detail.gallery) {
      pushUrl(item?.url, item?.alt);
    }
  }

  return list;
}

export default function ProductDetails({ productId }: { productId?: string }) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const router = useRouter();
  const [activeTab, setActiveTab] =
    useState<(typeof tabs)[number]["id"]>("description");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [wishlistBusy, setWishlistBusy] = useState(false);
  const [wishlistMessage, setWishlistMessage] = useState("");
  const [selectedVariantId, setSelectedVariantId] = useState<number>();
  const [activeImageUrl, setActiveImageUrl] = useState<string>("");
  const [productResult, setProductResult] = useState<{
    key: string;
    product?: CatalogProduct;
    detail?: ApiProductDetail;
    seo?: ApiProductSeo;
    error?: string;
  }>();

  const requestKey = productId ?? "";
  const loading = productResult?.key !== requestKey;
  const product = loading ? undefined : productResult?.product;
  const detail = loading ? undefined : productResult?.detail;
  const seo = loading ? undefined : productResult?.seo;
  const apiError = loading ? "" : productResult?.error ?? "";

  useEffect(() => {
    let cancelled = false;
    setActiveImageUrl("");
    setWishlistMessage("");

    const request = productId
      ? apiRequest<ApiProductDetailResponse>(
          `products/${encodeURIComponent(productId)}`,
        )
      : apiRequest<ApiProductDetailResponse>(
          "products?per_page=1&include=variants",
        );

    void request
      .then((payload) => {
        if (cancelled) return;
        const { detail: parsedDetail, seo: parsedSeo } =
          extractApiDetail(payload);
        if (!parsedDetail) {
          setProductResult({ key: requestKey });
          return;
        }
        const mappedProduct = mapApiProduct(parsedDetail);
        setProductResult({
          key: requestKey,
          product: mappedProduct,
          detail: parsedDetail,
          seo: parsedSeo,
        });
        setSelectedVariantId(mappedProduct.variants[0]?.id);
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setProductResult({
            key: requestKey,
            error:
              error instanceof Error
                ? error.message
                : "Could not load this product.",
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [productId, requestKey]);

  if (!product) {
    if (loading) {
      return (
        <section className="shop-details-section section-padding kbh-details-loader-wrap">
          <style jsx>{`
            @keyframes kbhShimmer {
              0% {
                background-position: -200% 0;
              }
              100% {
                background-position: 200% 0;
              }
            }

            .kbh-skeleton-card {
              background: #ffffff;
              border: 1px solid #eceae4;
              border-radius: 28px;
              padding: 32px;
              box-shadow: 0 12px 32px rgba(0, 0, 0, 0.04);
            }

            .kbh-skel {
              background: linear-gradient(
                90deg,
                #f2efe9 25%,
                #e6e1d6 50%,
                #f2efe9 75%
              );
              background-size: 200% 100%;
              animation: kbhShimmer 1.45s ease-in-out infinite;
              border-radius: 12px;
            }

            .kbh-skel-img {
              width: 100%;
              min-height: 360px;
              border-radius: 20px;
            }

            .kbh-skel-badge {
              width: 120px;
              height: 26px;
              border-radius: 999px;
              margin-bottom: 16px;
            }

            .kbh-skel-title {
              width: 78%;
              height: 36px;
              margin-bottom: 16px;
            }

            .kbh-skel-price {
              width: 130px;
              height: 28px;
              margin-bottom: 20px;
            }

            .kbh-skel-line {
              width: 100%;
              height: 15px;
              margin-bottom: 10px;
            }

            .kbh-skel-line.short {
              width: 68%;
              margin-bottom: 24px;
            }

            .kbh-skel-actions {
              display: flex;
              align-items: center;
              gap: 14px;
              flex-wrap: wrap;
              margin-top: 8px;
            }

            .kbh-skel-btn {
              height: 46px;
              border-radius: 999px;
            }

            .kbh-skel-btn.primary {
              width: 150px;
            }

            .kbh-skel-btn.secondary {
              width: 120px;
            }

            .kbh-loader-caption {
              display: inline-flex;
              align-items: center;
              gap: 10px;
              margin-top: 24px;
              font-size: 13px;
              font-weight: 600;
              color: #6b7280;
            }

            .kbh-spinner-dot {
              width: 16px;
              height: 16px;
              border-radius: 999px;
              border: 2.5px solid rgba(230, 65, 3, 0.22);
              border-top-color: #e64103;
              animation: kbhSpin 0.75s linear infinite;
            }

            @keyframes kbhSpin {
              to {
                transform: rotate(360deg);
              }
            }

            @media (max-width: 991px) {
              .kbh-skeleton-card {
                padding: 20px;
                border-radius: 22px;
              }
              .kbh-skel-img {
                min-height: 250px;
                margin-bottom: 20px;
              }
            }
          `}</style>

          <div className="container">
            <div className="kbh-skeleton-card" role="status" aria-live="polite">
              <div className="row align-items-center g-4">
                <div className="col-lg-6">
                  <div className="kbh-skel kbh-skel-img" />
                </div>
                <div className="col-lg-6">
                  <div className="kbh-skel kbh-skel-badge" />
                  <div className="kbh-skel kbh-skel-title" />
                  <div className="kbh-skel kbh-skel-price" />
                  <div className="kbh-skel kbh-skel-line" />
                  <div className="kbh-skel kbh-skel-line" />
                  <div className="kbh-skel kbh-skel-line short" />
                  <div className="kbh-skel-actions">
                    <div className="kbh-skel kbh-skel-btn primary" />
                    <div className="kbh-skel kbh-skel-btn secondary" />
                  </div>
                  <div className="kbh-loader-caption">
                    <span className="kbh-spinner-dot" aria-hidden="true" />
                    <span>Loading product details...</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    }

    return (
      <section className="shop-details-section section-padding">
        <style jsx>{`
          .kbh-empty-state {
            max-width: 540px;
            margin: 0 auto;
            text-align: center;
            background: #ffffff;
            border: 1px solid #eceae4;
            border-radius: 24px;
            padding: 40px 28px;
            box-shadow: 0 10px 28px rgba(0, 0, 0, 0.04);
          }

          .kbh-empty-icon {
            width: 56px;
            height: 56px;
            border-radius: 999px;
            margin: 0 auto 16px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 22px;
            background: #fff3ed;
            color: #e64103;
          }

          .kbh-empty-icon.error {
            background: #fef2f2;
            color: #dc2626;
          }

          .kbh-empty-title {
            margin: 0 0 8px;
            font-size: 22px;
            font-weight: 800;
            color: #111827;
          }

          .kbh-empty-text {
            margin: 0 0 24px;
            font-size: 14px;
            line-height: 1.6;
            color: #6b7280;
          }
        `}</style>

        <div className="container">
          <div className="kbh-empty-state" role={apiError ? "alert" : "status"}>
            <div className={`kbh-empty-icon${apiError ? " error" : ""}`}>
              <i
                className={
                  apiError
                    ? "fa-solid fa-triangle-exclamation"
                    : "fa-solid fa-utensils"
                }
              />
            </div>
            <h3 className="kbh-empty-title">
              {apiError ? "Could not load dish" : "Dish not found"}
            </h3>
            <p className="kbh-empty-text">
              {apiError ||
                "This product is not available in the storefront catalog."}
            </p>
            <Link href="/shop" className="theme-btn small-btn">
              Browse the menu
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const gallery = getGalleryImages(product, detail);
  const currentImage =
    activeImageUrl || gallery[0]?.url || product.gridImage || product.listImage;

  const selectedVariant =
    product.variants.find((variant) => variant.id === selectedVariantId) ??
    product.variants[0];

  const matchedRawVariant =
    detail?.variants?.find(
      (v) => Number(v.id) === Number(selectedVariant?.id),
    ) ?? detail?.variants?.[0];

  const effectiveUsdNum =
    parseUsdNumber(matchedRawVariant?.effective_price_minor) ??
    parseUsdNumber(matchedRawVariant?.sale_price_minor) ??
    parseUsdNumber(selectedVariant?.price) ??
    parseUsdNumber(product.price) ??
    0;

  const regularUsdNum = parseUsdNumber(matchedRawVariant?.regular_price_minor);
  const hasDiscount =
    regularUsdNum !== null && regularUsdNum > effectiveUsdNum;

  const normalizedId =
    detail?.id != null ? String(detail.id) : String(product.id);

  const displayedProduct: CatalogProduct = {
    ...product,
    id: product.id ?? normalizedId,
    slug: detail?.slug?.trim() || product.slug,
    variantId: selectedVariant?.id ?? product.variantId,
    price: effectiveUsdNum,
    sku: matchedRawVariant?.sku || selectedVariant?.sku || product.sku,
    available:
      matchedRawVariant?.in_stock ?? selectedVariant?.inStock ?? product.available ?? true,
    image: currentImage,
  };

  const wishlisted =
    isWishlisted(product.id) ||
    isWishlisted(normalizedId as unknown as number);

  const dishName = detail?.name?.trim() || product.name;
  const dishSlug = detail?.slug?.trim() || String(product.slug || product.id);
  const categoryLabel =
    product.category ||
    detail?.categories
      ?.map((cat) => cat.name)
      .filter(Boolean)
      .join(", ") ||
    "Menu";

  const shortDesc =
    detail?.short_description?.trim() || product.description || "";

  const fullHtmlDesc =
    detail?.description_html?.trim() ||
    detail?.description?.trim() ||
    shortDesc;

  const brandName =
    product.brandName || detail?.brand?.name?.trim() || "Not specified";

  const minOrderQty = detail?.min_order_quantity ?? 1;
  const maxOrderQty = detail?.max_order_quantity ?? 50;
  const isFeatured = Boolean(detail?.is_featured);
  const productType = detail?.type || "simple";
  const productTemplate = detail?.product_template || "physical";
  const priceDisplay = detail?.price_display || "standard";

  const tagsList =
    Array.isArray(product.tags) && product.tags.length > 0
      ? product.tags
      : Array.isArray(detail?.tags)
        ? detail.tags
        : [];

  const handleWishlistClick = async () => {
    if (wishlistBusy) return;
    setWishlistBusy(true);
    setWishlistMessage("");
    try {
      await Promise.resolve(toggleWishlist(displayedProduct));
      setWishlistMessage(
        wishlisted ? "Removed from wishlist." : "Saved to wishlist.",
      );
    } catch {
      setWishlistMessage("Could not update wishlist.");
    } finally {
      setWishlistBusy(false);
    }
  };

  const handlePurchase = async (destination: "/shop-cart" | "/checkout") => {
    if (submitting) return;
    setSubmitting(true);
    let addedToCart = false;
    try {
      addedToCart = await addToCart(displayedProduct, quantity);
    } finally {
      setSubmitting(false);
    }
    if (!addedToCart) return;
    setAdded(true);
    router.push(destination);
  };

  return (
    <section className="shop-details-section section-padding kbh-details-section">
      <style jsx>{`
        .kbh-details-section {
          background-color: #f9f8f6;
        }

        .kbh-cat-pill {
          display: inline-block;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #e64103;
          background: #fff3ed;
          border: 1px solid #ffd8c4;
          padding: 5px 12px;
          border-radius: 999px;
          margin-bottom: 12px;
        }

        .kbh-dish-title {
          font-size: 32px;
          font-weight: 800;
          color: #111827;
          line-height: 1.25;
          margin: 0 0 14px;
        }

        .kbh-price-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
          flex-wrap: wrap;
        }

        .kbh-current-price {
          font-size: 26px;
          font-weight: 800;
          color: #0f8f43;
        }

        .kbh-compare-price {
          font-size: 17px;
          color: #9ca3af;
          text-decoration: line-through;
        }

        .kbh-short-desc {
          font-size: 15px;
          line-height: 1.65;
          color: #4b5563;
          margin: 0 0 22px;
        }

        .kbh-gallery-thumbs {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 14px;
          flex-wrap: wrap;
        }

        .kbh-gallery-thumb-btn {
          width: 72px;
          height: 72px;
          padding: 0;
          border-radius: 12px;
          border: 2px solid transparent;
          overflow: hidden;
          background: #ffffff;
          cursor: pointer;
          transition: border-color 0.2s ease, transform 0.2s ease;
        }

        .kbh-gallery-thumb-btn.active {
          border-color: #e64103;
          transform: translateY(-2px);
        }

        .kbh-gallery-thumb-btn img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .kbh-left-meta-card {
          margin-top: 18px;
          background: #ffffff;
          border: 1px solid #eceae4;
          border-radius: 18px;
          padding: 18px 20px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);
        }

        .kbh-left-meta-title {
          font-size: 14px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #111827;
          margin: 0 0 12px;
        }

        .kbh-left-meta-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px 14px;
        }

        .kbh-meta-cell {
          background: #faf9f6;
          border: 1px solid #f0ede6;
          border-radius: 12px;
          padding: 10px 12px;
        }

        .kbh-meta-label {
          display: block;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          color: #6b7280;
          margin-bottom: 3px;
        }

        .kbh-meta-value {
          display: block;
          font-size: 13px;
          font-weight: 700;
          color: #111827;
          word-break: break-word;
        }

        .kbh-wishlist-feedback {
          margin-top: 10px;
          font-size: 13px;
          font-weight: 600;
          color: #0f8f43;
        }

        .kbh-rich-desc {
          font-size: 15px;
          line-height: 1.8;
          color: #374151;
        }

        .kbh-rich-desc :global(p) {
          margin-bottom: 14px;
        }

        .kbh-rich-desc :global(p:last-child) {
          margin-bottom: 0;
        }

        .kbh-info-table {
          background: #ffffff;
          border-radius: 14px;
          overflow: hidden;
        }

        .kbh-info-table td:first-child {
          width: 220px;
          font-weight: 700;
          color: #111827;
          background: #faf9f6;
        }

        .kbh-info-table td:last-child {
          color: #374151;
        }

        @media (max-width: 575px) {
          .kbh-left-meta-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }
      `}</style>

      <div className="container">
        <div className="shop-details-wrapper">
          <div className="row align-items-start g-4">
            <div className="col-lg-6">
              <div className="shop-details-image">
                <div className="shop-thumb">
                  <img src={currentImage} alt={dishName} />
                </div>

                {gallery.length > 1 && (
                  <div className="kbh-gallery-thumbs">
                    {gallery.map((item, index) => (
                      <button
                        key={`${item.url}-${index}`}
                        type="button"
                        aria-label={`View image ${index + 1} of ${dishName}`}
                        onClick={() => setActiveImageUrl(item.url)}
                        className={`kbh-gallery-thumb-btn${
                          currentImage === item.url ? " active" : ""
                        }`}
                      >
                        <img src={item.url} alt={item.alt} />
                      </button>
                    ))}
                  </div>
                )}

                <div className="kbh-left-meta-card">
                  <h3 className="kbh-left-meta-title">Dish Highlights</h3>
                  <div className="kbh-left-meta-grid">
                    <div className="kbh-meta-cell">
                      <span className="kbh-meta-label">SKU</span>
                      <span className="kbh-meta-value">
                        {displayedProduct.sku || "Not listed"}
                      </span>
                    </div>
                    <div className="kbh-meta-cell">
                      <span className="kbh-meta-label">Availability</span>
                      <span
                        className="kbh-meta-value"
                        style={{
                          color: displayedProduct.available
                            ? "#0f8f43"
                            : "#dc2626",
                        }}
                      >
                        {displayedProduct.available
                          ? "In stock"
                          : "Out of stock"}
                      </span>
                    </div>
                    <div className="kbh-meta-cell">
                      <span className="kbh-meta-label">Category</span>
                      <span className="kbh-meta-value">{categoryLabel}</span>
                    </div>
                    <div className="kbh-meta-cell">
                      <span className="kbh-meta-label">Selection</span>
                      <span className="kbh-meta-value">
                        {isFeatured ? "Chef's Pick" : "Menu Dish"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="product-details-content">
                <span className="kbh-cat-pill">{categoryLabel}</span>
                <h2 className="kbh-dish-title">{dishName}</h2>

                <div className="kbh-price-row">
                  <span className="kbh-current-price">
                    {formatUsd(effectiveUsdNum)}
                  </span>
                  {hasDiscount && (
                    <span className="kbh-compare-price">
                      {formatUsd(regularUsdNum)}
                    </span>
                  )}
                </div>

                {shortDesc && <p className="kbh-short-desc">{shortDesc}</p>}

                {product.variants.length > 1 && (
                  <label className="d-block mb-3">
                    Choose an option
                    <select
                      className="form-select mt-1"
                      value={selectedVariant?.id ?? ""}
                      onChange={(event) =>
                        setSelectedVariantId(Number(event.target.value))
                      }
                    >
                      {product.variants.map((variant) => (
                        <option
                          key={variant.id}
                          value={variant.id}
                          disabled={!variant.inStock}
                        >
                          {variant.attributes
                            .map(
                              (attribute) =>
                                `${attribute.name}: ${attribute.value}`,
                            )
                            .filter(Boolean)
                            .join(", ") ||
                            variant.sku ||
                            `Option ${variant.id}`}
                          {" — "}
                          {formatUsd(variant.price)}
                          {!variant.inStock ? " (Out of stock)" : ""}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                {!displayedProduct.available && (
                  <p role="status">This product is currently out of stock.</p>
                )}

                <div className="cart-quantity">
                  <p className="qty">
                    <button
                      className="qtyminus"
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() =>
                        setQuantity((current) =>
                          Math.max(minOrderQty, current - 1),
                        )
                      }
                    >
                      −
                    </button>
                    <input
                      type="number"
                      name="qty"
                      min={minOrderQty}
                      max={maxOrderQty}
                      step="1"
                      value={quantity}
                      aria-label="Quantity"
                      onChange={(event) => {
                        const nextValue = Number(event.target.value);
                        setQuantity(
                          Math.min(
                            maxOrderQty,
                            Math.max(minOrderQty, nextValue || minOrderQty),
                          ),
                        );
                      }}
                    />
                    <button
                      className="qtyplus"
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() =>
                        setQuantity((current) =>
                          Math.min(maxOrderQty, current + 1),
                        )
                      }
                    >
                      +
                    </button>
                  </p>

                  <button
                    type="button"
                    className={`shop-btn theme-btn${
                      !displayedProduct.available ? " disabled" : ""
                    }`}
                    disabled={
                      !displayedProduct.available ||
                      !displayedProduct.variantId ||
                      submitting
                    }
                    onClick={() => handlePurchase("/shop-cart")}
                  >
                    {submitting ? "Adding..." : "Add to cart"}
                  </button>

                  <button
                    type="button"
                    className="theme-btn alt-color radius-xs"
                    disabled={
                      !displayedProduct.available ||
                      !displayedProduct.variantId ||
                      submitting
                    }
                    onClick={() => handlePurchase("/checkout")}
                  >
                    Buy now
                  </button>

                  <div className="icon-item">
                    <button
                      type="button"
                      className="icon"
                      disabled={wishlistBusy}
                      aria-label={
                        wishlisted ? "Remove from wishlist" : "Add to wishlist"
                      }
                      aria-pressed={wishlisted}
                      onClick={handleWishlistClick}
                    >
                      <i
                        className={`${wishlisted ? "fas" : "far"} fa-heart${
                          wishlisted ? " text-danger" : ""
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {wishlistMessage && (
                  <p className="kbh-wishlist-feedback" role="status">
                    {wishlistMessage}
                  </p>
                )}

                {added && (
                  <p className="visually-hidden" role="status">
                    Added {quantity} {dishName} to cart.
                  </p>
                )}

                {product.officialUrl && (
                  <a
                    href={product.officialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link-btn"
                  >
                    View on the official menu
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="single-tab">
            <ul className="nav mb-5" role="tablist">
              {tabs.map((tab) => (
                <li className="nav-item" key={tab.id}>
                  <button
                    type="button"
                    className={`nav-link${activeTab === tab.id ? " active" : ""}`}
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <span>{tab.label}</span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="tab-content">
              <div
                id="description"
                className={`tab-pane fade${
                  activeTab === "description" ? " show active" : ""
                }`}
                role="tabpanel"
              >
                <div className="description-items">
                  <div className="description-content">
                    <h3 className="mb-3">{dishName}</h3>
                    <div
                      className="kbh-rich-desc"
                      dangerouslySetInnerHTML={{
                        __html: sanitizeHtml(fullHtmlDesc),
                      }}
                    />
                  </div>
                </div>
              </div>

              <div
                id="information"
                className={`tab-pane fade${
                  activeTab === "information" ? " show active" : ""
                }`}
                role="tabpanel"
              >
                <div className="table-responsive mb-15">
                  <table className="table table-bordered kbh-info-table">
                    <tbody>
                      <tr>
                        <td>Product ID</td>
                        <td>{String(detail?.id ?? product.id)}</td>
                      </tr>
                      <tr>
                        <td>Slug</td>
                        <td>{dishSlug}</td>
                      </tr>
                      <tr>
                        <td>Category</td>
                        <td>{categoryLabel}</td>
                      </tr>
                      <tr>
                        <td>Brand</td>
                        <td>{brandName}</td>
                      </tr>
                      <tr>
                        <td>SKU</td>
                        <td>{displayedProduct.sku || "Not listed"}</td>
                      </tr>
                      <tr>
                        <td>Regular / Sale Price</td>
                        <td>
                          {regularUsdNum !== null && hasDiscount
                            ? `${formatUsd(regularUsdNum)} / ${formatUsd(effectiveUsdNum)}`
                            : formatUsd(effectiveUsdNum)}
                        </td>
                      </tr>
                      <tr>
                        <td>Availability</td>
                        <td>
                          {displayedProduct.available
                            ? "In stock"
                            : "Out of stock"}
                        </td>
                      </tr>
                      <tr>
                        <td>Order Quantity</td>
                        <td>
                          Min: {minOrderQty}
                          {detail?.max_order_quantity != null
                            ? `, Max: ${detail.max_order_quantity}`
                            : ", Max: Unlimited"}
                        </td>
                      </tr>
                      <tr>
                        <td>Product Type &amp; Template</td>
                        <td style={{ textTransform: "capitalize" }}>
                          {productType} / {productTemplate} ({priceDisplay})
                        </td>
                      </tr>
                      <tr>
                        <td>Featured</td>
                        <td>
                          {isFeatured ? "Chef's Pick / Featured" : "Standard"}
                        </td>
                      </tr>
                      <tr>
                        <td>Gallery Images</td>
                        <td>{gallery.length}</td>
                      </tr>
                      <tr>
                        <td>Tags</td>
                        <td>
                          {tagsList.length > 0
                            ? tagsList.join(", ")
                            : "Not listed"}
                        </td>
                    </tr>
                      {seo?.meta_description && (
                        <tr>
                          <td>SEO Summary</td>
                          <td>{seo.meta_description}</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div
                id="reviews"
                className={`tab-pane fade${
                  activeTab === "reviews" ? " show active" : ""
                }`}
                role="tabpanel"
              >
                <p>No reviews have been published for this product.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}