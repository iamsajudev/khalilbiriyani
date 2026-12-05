"use client";

import Link from "next/link";
import { useState } from "react";
import { useShop } from "./ShopProvider";
import { brands, catalogProducts, formatPrice } from "./products";

const tabs = [
  { id: "description", label: "Description" },
  { id: "information", label: "Product information" },
  { id: "reviews", label: "Reviews" },
] as const;

export default function ProductDetails({ productId }: { productId?: string }) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const [activeTab, setActiveTab] =
    useState<(typeof tabs)[number]["id"]>("description");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const product = productId
    ? catalogProducts.find((item) => item.id === productId)
    : catalogProducts[0];

  if (!product) {
    return (
      <section className="shop-details-section section-padding">
        <div className="container">
          <p role="status">That dish could not be found in the mock menu.</p>
          <Link href="/shop" className="theme-btn small-btn">
            Browse the menu
          </Link>
        </div>
      </section>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const brandName =
    brands.find((brand) => brand.id === product.brandId)?.name ??
    "Khalil Biryani House";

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
                <div className="price-list wow fadeInUp">
                  <ul>
                    <li>{formatPrice(product.price)}</li>
                  </ul>
                </div>
                <p className="details-text mb-3">{product.description}</p>
                <div className="cart-quantity wow fadeInUp">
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
                  <Link
                    href="/shop-cart"
                    className="shop-btn theme-btn"
                    onClick={() => {
                      addToCart(product, quantity);
                      setAdded(true);
                    }}
                  >
                    Add to cart
                  </Link>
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
                <p className="mt-3">
                  This menu and cart are a local demo. Orders are not sent to
                  the restaurant.
                </p>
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
                        <td>{product.sku || "Not listed"}</td>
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
                <p>No customer reviews are available in this demo catalog.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
