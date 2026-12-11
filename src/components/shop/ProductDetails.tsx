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
    return (
      <section className="shop-details-section section-padding">
        <div className="container">
          <p role={apiError ? "alert" : "status"}>
            {loading
              ? "Loading product details..."
              : apiError || "This product is not available in the storefront catalog."}
          </p>
          <Link href="/shop" className="theme-btn small-btn">
            Browse the menu
          </Link>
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
                    <p>{product.description}</p>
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
