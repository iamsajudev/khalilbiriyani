"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  catalogProducts,
  formatPrice,
  type CatalogProduct,
} from "@/components/shop/products";

const sectionProducts = catalogProducts.slice(0, 6);
const highlightedProduct = sectionProducts[0];

// 23 days, 0 hours, 39 mins, 15 secs in seconds
const INITIAL_SECONDS = 23 * 86400 + 39 * 60 + 15;

function OfferCountdown() {
  const [remaining, setRemaining] = useState(INITIAL_SECONDS);

  useEffect(() => {
    const timer = setInterval(() => {
      setRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const days = String(Math.floor(remaining / 86400)).padStart(2, "0");
  const hours = String(Math.floor((remaining % 86400) / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((remaining % 3600) / 60)).padStart(2, "0");
  const seconds = String(remaining % 60).padStart(2, "0");

  return (
    <div className="coming-soon-timer">
      <div className="timer-content">
        <h3>{days}</h3>
        <p>Days</p>
      </div>
      <div className="timer-content">
        <h3>{hours}</h3>
        <p>Hours</p>
      </div>
      <div className="timer-content">
        <h3>{minutes}</h3>
        <p>Minutes</p>
      </div>
      <div className="timer-content">
        <h3>{seconds}</h3>
        <p>Seconds</p>
      </div>
    </div>
  );
}

function FoodProductCard({
  product,
  className,
}: {
  product: CatalogProduct;
  className: string;
}) {
  return (
    <div className={className}>
      <article className="food-category-card-item">
        <Link
          href={`/shop-details?product=${product.id}`}
          className="arrow"
          aria-label={`View ${product.name}`}
        >
          <i className="fa-solid fa-plus" />
        </Link>
        <div className="food">
          <img src={product.gridImage} alt={product.name} />
        </div>
        <div className="food-content">
          <div className="content-item">
            <div className="item">
              <h3>
                <Link href={`/shop-details?product=${product.id}`}>
                  {product.name}
                </Link>
              </h3>
              <p>{product.description.slice(0, 50)}...</p>
            </div>
          </div>
          <h4>{formatPrice(product.price)}</h4>
        </div>
      </article>
    </div>
  );
}

export default function Index3FoodCategory() {
  return (
    <section className="food-category-section section-padding fix">
      <div className="left-shape float-bob-y">
        <img src="/assets/img/home-3/food-3.png" alt="" />
      </div>
      <div className="left-shape-2 float-bob-y">
        <img src="/assets/img/home-3/food-shape-3.png" alt="" />
      </div>
      <div className="right-shape float-bob-y">
        <img src="/assets/img/home-3/food-shape-4.png" alt="" />
      </div>
      <div className="right-shape-2 float-bob-y">
        <img src="/assets/img/home-3/food-shape-5.png" alt="" />
      </div>
      <div className="container">
        <div className="section-title text-center">
          <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
            Khalil favorites
          </span>
          <h2 className="tx-title sec_title tz-itm-title tz-itm-anim">
            Authentic Bangladeshi dishes
          </h2>
          <div className="sec-line mt-3 mb-4">
            <img src="/assets/img/home-1/sec-line.png" alt="" />
          </div>
          <p>
            Explore biryani and traditional favorites from the Khalil Biryani
            House menu.
          </p>
        </div>
        <div className="row g-4">
          {sectionProducts.slice(0, 4).map((product) => (
            <FoodProductCard
              key={product.id}
              product={product}
              className="col-xl-3 col-lg-6 col-md-6"
            />
          ))}
          {sectionProducts[4] && (
            <FoodProductCard
              product={sectionProducts[4]}
              className="col-xl-3 col-lg-6 col-md-6 cols-item-1"
            />
          )}
          {highlightedProduct && (
            <div className="col-xl-6 col-lg-12 cols-item-3">
              <div
                className="food-banner-items bg-cover"
                style={{
                  backgroundImage: "url('/assets/img/home-3/food-bg.jpg')",
                }}
              >
                <div className="offer-shape">
                  <img src="/assets/img/home-3/offer.png" alt="50% off" />
                </div>
                <div className="content">
                  <h3 className="title">{highlightedProduct.name}</h3>
                  <h4 className="price">
                    {formatPrice(highlightedProduct.price)}{" "}
                    <del>{formatPrice(highlightedProduct.price * 2)}</del>
                  </h4>
                  <OfferCountdown />
                  <Link
                    href={`/shop-details?product=${highlightedProduct.id}`}
                    className="theme-btn small-btn"
                  >
                    Order Now <i className="fa-solid fa-basket-shopping" />
                  </Link>
                </div>
                <div className="shape-image">
                  <img src="/assets/img/home-3/food-shape.png" alt="" />
                </div>
                <div className="chiken-image">
                  <img
                    src={highlightedProduct.image}
                    alt={highlightedProduct.name}
                  />
                </div>
              </div>
            </div>
          )}
          {sectionProducts[5] && (
            <FoodProductCard
              product={sectionProducts[5]}
              className="col-xl-3 col-lg-6 col-md-6 cols-item-2"
            />
          )}
        </div>
      </div>
    </section>
  );
}