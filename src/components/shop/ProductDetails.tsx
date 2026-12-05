"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useShop } from "./ShopProvider";
import type { ShopProduct } from "./products";

const mainImage = "/assets/img/inner-page/shop/shop-details-01.png";
const thumbnails = ["small1.png", "small2.png", "small3.png", "small4.png"];

const product: ShopProduct = {
  id: "classic-beef-hotdog-detail",
  name: "Classic Beef Hotdog",
  price: 899,
  image: mainImage,
};

const tabs = [
  { id: "description", label: "Description" },
  { id: "additional", label: "Additional Information" },
  { id: "review", label: "reviews (3)" },
] as const;

const reviews = [
  {
    name: "miklos salsa",
    image: "client-01.png",
  },
  {
    name: "Ethan Turner",
    image: "client-02.png",
  },
  {
    name: "Devid Miller",
    image: "client-03.png",
  },
];

export default function ProductDetails() {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] =
    useState<(typeof tabs)[number]["id"]>("description");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const wishlisted = isWishlisted(product.id);

  const handleReviewSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setReviewSubmitted(true);
  };

  const changeQuantity = (amount: number) => {
    setQuantity((current) => Math.min(10, Math.max(1, current + amount)));
  };

  return (
    <section className="shop-details-section section-padding">
      <div className="container">
        <div className="shop-details-wrapper">
          <div className="row">
            <div className="col-lg-6">
              <div className="shop-details-image">
                <div className="tab-content">
                  {thumbnails.map((thumbnail, index) => (
                    <div
                      id={`thumb${index + 1}`}
                      className={`tab-pane fade${activeImage === index ? " show active" : ""}`}
                      key={thumbnail}
                      role="tabpanel"
                    >
                      <div className="shop-thumb">
                        <img src={mainImage} alt={product.name} />
                      </div>
                    </div>
                  ))}
                </div>
                <ul className="nav mb-5">
                  {thumbnails.map((thumbnail, index) => (
                    <li className="nav-item" key={thumbnail}>
                      <a
                        href={`#thumb${index + 1}`}
                        data-bs-toggle="tab"
                        className={`nav-link${index === 0 ? " ps-0" : ""}${activeImage === index ? " active" : ""}`}
                        aria-selected={activeImage === index}
                        onClick={(event) => {
                          event.preventDefault();
                          setActiveImage(index);
                        }}
                      >
                        <img
                          src={`/assets/img/inner-page/shop/${thumbnail}`}
                          alt={`Product view ${index + 1}`}
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="product-details-content">
                <span className="des-sub">FAST FOOD</span>
                <h2 className="pb-3 text-anim">{product.name}</h2>
                <div className="star pb-3 wow fadeInUp">
                  {Array.from({ length: 5 }, (_, index) => (
                    <a href="#review" key={index} aria-label={`${index + 1} star`}>
                      <i className="fas fa-star" />
                    </a>
                  ))}
                  <span>(4.50)4 Reviews</span>
                </div>
                <div className="price-list wow fadeInUp" data-wow-delay=".4s">
                  <ul>
                    <li>$899.00</li>
                    <li><del>$999.00</del></li>
                  </ul>
                </div>
                <p className="details-text mb-3 wow fadeInUp" data-wow-delay=".2s">
                  This is a cutting-edge laptop designed to deliver exceptional
                  performance and advanced features for professionals and
                  creative enthusiasts.
                </p>
                <ul className="sp-details-list">
                  <li>
                    <i className="fa-solid fa-check" />
                    Use coupon SS23 to get extra $23 off (only this product)
                  </li>
                  <li>
                    <i className="fa-solid fa-check" />
                    Estimated delivery time 14-30 days
                  </li>
                  <li>
                    <i className="fa-solid fa-check" />
                    18 months warranty at Genuine Warranty Center.
                  </li>
                </ul>
                <div className="cart-quantity wow fadeInUp" data-wow-delay=".6s">
                  <p className="qty">
                    <button
                      className="qtyminus"
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => changeQuantity(-1)}
                    >
                      −
                    </button>
                    <input
                      type="number"
                      name="qty"
                      id="qty2"
                      min="1"
                      max="10"
                      step="1"
                      value={quantity}
                      onChange={(event) => {
                        const nextValue = Number(event.target.value);
                        setQuantity(Math.min(10, Math.max(1, nextValue || 1)));
                      }}
                    />
                    <button
                      className="qtyplus"
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => changeQuantity(1)}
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
                    <Link
                      href="/wishlist"
                      className="icon"
                      aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                      aria-pressed={wishlisted}
                      onClick={() => toggleWishlist(product)}
                    >
                      <i className={`far fa-heart${wishlisted ? " text-danger" : ""}`} />
                    </Link>
                    <Link href="/shop" className="icon" aria-label="Share product">
                      <i className="far fa-share" />
                    </Link>
                  </div>
                </div>
                {added && (
                  <p className="visually-hidden" role="status">
                    Added {quantity} {product.name} to cart.
                  </p>
                )}
                <div className="details-info">
                  <span>SKU:</span> <Link href="/shop">124224</Link>
                </div>
                <div className="details-info">
                  <span>Categories:</span> <Link href="/shop">Pizza</Link>
                </div>
                <div className="details-info">
                  <span>Tags:</span> <Link href="/shop">Burgers, Pizza</Link>
                </div>
              </div>
            </div>
          </div>
          <div className="single-tab">
            <ul className="nav mb-5" role="tablist">
              {tabs.map((tab) => (
                <li className="nav-item" key={tab.id}>
                  <a
                    href={`#${tab.id}`}
                    data-bs-toggle="tab"
                    className={`nav-link${tab.id === "description" ? " ps-0" : ""}${activeTab === tab.id ? " active" : ""}`}
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={(event) => {
                      event.preventDefault();
                      setActiveTab(tab.id);
                    }}
                  >
                    <span>{tab.label}</span>
                  </a>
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
                    <h3>Product descriptions</h3>
                    <p className="mb-4">
                      At vero eos et accusamus et iusto odio dignissimos ducimus
                      qui blanditiis praesentium voluptatum deleniti atque
                      corrupti quos dolores et quas molestias excepturi sint
                      occaecati cupiditate non provident, similique sunt in
                      culpa qui officia deserunt mollitia animi, id est laborum
                      et dolorum fuga. Et harum quidem rerum facilis est et
                      expedita distinctio. When purchasing or selling a
                      handcrafted painting, it&apos;s essential to have a clear
                      understanding of these product details to make an informed
                      decision and to provide potential buyers with a
                      comprehensive description of the artwork. Additionally,
                      the value and significance of a handcrafted painting can
                      be influenced by factors like the artist&apos;s
                      reputation, the rarity of the piece, and the demand for
                      their work in the art market.
                    </p>
                    <p>
                      When purchasing or selling a handcrafted painting, it&apos;s
                      essential to have a clear understanding of these product
                      details to make an informed decision and to provide
                      potential buyers with a comprehensive description of the
                      artwork. Additionally, the value and significance of a
                      handcrafted painting can be influenced by factors like
                      the artist&apos;s reputation, the rarity of the piece,
                      and the demand for their work in the art market.painting
                      can be influenced by factors like the artist&apos;s
                      reputation, the rarity of the piece, and the demand for
                      their work in the art market.
                    </p>
                    <div className="description-list-items d-flex justify-content-between">
                      {[0, 1].map((column) => (
                        <ul className="description-list" key={column}>
                          <li>Model wears: <span>UK 10/ EU 38/ US 6</span></li>
                          <li>Occasion: <span> Lifestyle, Sport</span></li>
                          <li>Country: <span>Italy</span></li>
                        </ul>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div
                id="additional"
                className={`tab-pane fade${activeTab === "additional" ? " show active" : ""}`}
                role="tabpanel"
              >
                <div className="table-responsive mb-15">
                  <table className="table table-bordered">
                    <tbody>
                      <tr><td>Weight</td><td>240 Ton</td></tr>
                      <tr><td>Dimensions</td><td>20 × 30 × 40 cm</td></tr>
                      <tr><td>Colors</td><td>Black, Blue, Green</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div
                id="review"
                className={`tab-pane fade${activeTab === "review" ? " show active" : ""}`}
                role="tabpanel"
              >
                <div className="review-items">
                  {reviews.map(({ name, image }) => (
                    <div
                      className="admin-items d-flex flex-wrap flex-md-nowrap align-items-center pb-4"
                      key={name}
                    >
                      <div className="admin-img pb-4 pb-md-0 me-4">
                        <img src={`/assets/img/inner-page/shop/${image}`} alt="image" />
                      </div>
                      <div className="content p-4">
                        <div className="head-content pb-1 d-flex flex-wrap justify-content-between">
                          <h3>{name}<span>27June 2026 at 5.44pm</span></h3>
                          <div className="star">
                            {Array.from({ length: 5 }, (_, index) => (
                              <i className="fas fa-star" key={index} />
                            ))}
                          </div>
                        </div>
                        <p>
                          Lorem ipsum dolor sit amet consectetur adipiscing elit.
                          Curabitur vulputate vestibulum Phasellus rhoncus dolor
                          eget viverra pretium.Curabitur vulputate vestibulum
                          Phasellus rhoncus dolor eget viverra pretium.
                        </p>
                      </div>
                    </div>
                  ))}
                  <div className="review-title mt-5 py-15 mb-30">
                    <h4>add a review</h4>
                    <div className="rate-now d-flex align-items-center">
                      <p>Rate this product? *</p>
                      <div className="star">
                        {Array.from({ length: 5 }, (_, index) => (
                          <i className="fas fa-star" key={index} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="review-form">
                    <form id="product-review-form" onSubmit={handleReviewSubmit}>
                      <div className="row g-4">
                        <div className="col-lg-6">
                          <div className="form-clt">
                            <input type="text" name="name" placeholder="Full Name" />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="form-clt">
                            <input type="email" name="email" placeholder="email addres" />
                          </div>
                        </div>
                        <div className="col-lg-12 wow fadeInUp" data-wow-delay=".8">
                          <div className="form-clt-big form-clt">
                            <textarea name="message" placeholder="message" />
                          </div>
                        </div>
                        <div className="col-lg-6 wow fadeInUp" data-wow-delay=".9">
                          <button type="submit" className="theme-btn">
                            Post Submit <i className="far fa-arrow-right" />
                          </button>
                        </div>
                      </div>
                    </form>
                    {reviewSubmitted && (
                      <p role="status">Product reviews are not connected yet.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
