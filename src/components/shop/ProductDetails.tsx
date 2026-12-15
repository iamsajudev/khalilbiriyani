"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useShop } from "./ShopProvider";
import { formatPrice, mapApiProduct } from "./products";
import { apiRequest, unwrapData } from "@/lib/api";
import type { CatalogProduct } from "./products";

const tabs = [
  { id: "description", label: "Description" },
  { id: "information", label: "Product information" },
  { id: "reviews", label: "Reviews" },
] as const;

export default function ProductDetails({ productId }: { productId?: string }) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const router = useRouter();
  const [activeTab, setActiveTab] =
    useState<(typeof tabs)[number]["id"]>("description");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [selectedVariantId, setSelectedVariantId] = useState<number>();
  const [productResult, setProductResult] = useState<{
    key: string;
    product?: CatalogProduct;
    error?: string;
  }>();
  const requestKey = productId ?? "";
  const loading = productResult?.key !== requestKey;
  const product = loading ? undefined : productResult?.product;
  const apiError = loading ? "" : productResult?.error ?? "";

  useEffect(() => {
    let cancelled = false;
    const request = productId
      ? apiRequest<unknown>(`products/${encodeURIComponent(productId)}`)
      : apiRequest<unknown>("products?per_page=1&include=variants");
    void request
      .then((payload) => {
        if (cancelled) return;
        const unwrapped = unwrapData<unknown>(payload);
        const row = Array.isArray(unwrapped) ? unwrapped[0] : unwrapped;
        if (!row) {
          setProductResult({ key: requestKey });
          return;
        }
        const mappedProduct = mapApiProduct(row);
        setProductResult({ key: requestKey, product: mappedProduct });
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

  const selectedVariant =
    product.variants.find((variant) => variant.id === selectedVariantId) ??
    product.variants[0];
  const displayedProduct: CatalogProduct = selectedVariant
    ? {
      ...product,
      variantId: selectedVariant.id,
      price: selectedVariant.price,
      sku: selectedVariant.sku,
      available: selectedVariant.inStock,
    }
    : product;
  const wishlisted = isWishlisted(product.id);
  const brandName = product.brandName || "Not specified";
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
console.log("asdasds",product)
  return (
    <section className="shop-details-section section-padding">
      <div className="container">
        <div className="shop-details-wrapper">
          <div className="row">
            <div className="col-lg-6">
              <div className="shop-details-image">
                <div className="shop-thumb">
                  <img src={product.image} alt={product.name} />
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="product-details-content">
                <span className="des-sub">{product.category}</span>
                <h2 className="pb-3 text-anim">{product.name}</h2>
                <div className="price-list">
                  <ul>
                    <li>{formatPrice(displayedProduct.price)}</li>
                  </ul>
                </div>
                <p className="details-text mb-3">{product.description}</p>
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
                        <option key={variant.id} value={variant.id} disabled={!variant.inStock}>
                          {variant.attributes
                            .map((attribute) => `${attribute.name}: ${attribute.value}`)
                            .filter(Boolean)
                            .join(", ") || variant.sku || `Option ${variant.id}`}
                          {" — "}
                          {formatPrice(variant.price)}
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
                        setQuantity((current) => Math.max(1, current - 1))
                      }
                    >
                      −
                    </button>
                    <input
                      type="number"
                      name="qty"
                      min="1"
                      max="10"
                      step="1"
                      value={quantity}
                      aria-label="Quantity"
                      onChange={(event) => {
                        const nextValue = Number(event.target.value);
                        setQuantity(Math.min(10, Math.max(1, nextValue || 1)));
                      }}
                    />
                    <button
                      className="qtyplus"
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() =>
                        setQuantity((current) => Math.min(10, current + 1))
                      }
                    >
                      +
                    </button>
                  </p>
                  <button
                    type="button"
                    className={`shop-btn theme-btn${!displayedProduct.available ? " disabled" : ""}`}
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
                      aria-label={
                        wishlisted ? "Remove from wishlist" : "Add to wishlist"
                      }
                      aria-pressed={wishlisted}
                      onClick={() => toggleWishlist(product)}
                    >
                      <i
                        className={`far fa-heart${wishlisted ? " text-danger" : ""}`}
                      />
                    </button>
                  </div>
                </div>
                {added && (
                  <p className="visually-hidden" role="status">
                    Added {quantity} {product.name} to cart.
                  </p>
                )}
                <a
                  href={product.officialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="link-btn"
                >
                  View on the official menu
                </a>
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
                className={`tab-pane fade${activeTab === "description" ? " show active" : ""}`}
                role="tabpanel"
              >
                <div className="description-items">
                  <div className="description-content">
                    <h3>{product.name}</h3>
                    <p>{product.description_html}</p>
                  </div>
                </div>
              </div>
              <div
                id="information"
                className={`tab-pane fade${activeTab === "information" ? " show active" : ""}`}
                role="tabpanel"
              >
                <div className="table-responsive mb-15">
                  <table className="table table-bordered">
                    <tbody>
                      <tr>
                        <td>Category</td>
                        <td>{product.category}</td>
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
                        <td>Tags</td>
                        <td>{product.tags.join(", ")}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div
                id="reviews"
                className={`tab-pane fade${activeTab === "reviews" ? " show active" : ""}`}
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
