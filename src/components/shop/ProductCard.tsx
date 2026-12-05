"use client";

import Link from "next/link";
import NiceSelect from "@/components/inner-pages/NiceSelect";
import { useShop } from "./ShopProvider";
import type { CatalogProduct } from "./products";

const sizes = [
  { label: "Large", value: "large" },
  { label: "Medium", value: "medium" },
  { label: "Small", value: "small" },
];

function ProductStars() {
  return (
    <div className="star">
      <i className="fa-etch fa-solid fa-star" />
      <i className="fa-etch fa-solid fa-star" />
      <i className="fa-etch fa-solid fa-star" />
      <i className="fa-etch fa-solid fa-star" />
      <i className="fa-light fa-star" />
    </div>
  );
}

const cardShape = (
  <svg
    width="292"
    height="162"
    viewBox="0 0 292 162"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z"
      fill="#F4F1EA"
    />
  </svg>
);

export default function ProductCard({
  product,
  list = false,
}: {
  product: CatalogProduct;
  list?: boolean;
}) {
  const { addToCart } = useShop();

  const handleAdd = () => {
    addToCart(
      { ...product, image: list ? product.listImage : product.gridImage },
      1,
    );
  };

  if (list) {
    return (
      <article className="shop-list-inner">
        <div className="icon">
          <Link href="/shop-cart" onClick={handleAdd} aria-label={`Add ${product.name} to cart`}>
            <i className="fa-solid fa-plus" />
          </Link>
          <div className="frame">
            <img src="/assets/img/home-4/frame.png" alt="img" />
          </div>
        </div>
        <div className="shape">
          <svg
            width="179"
            height="322"
            viewBox="0 0 179 322"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M20 322C8.95429 322 -3.91405e-07 313.046 -8.74228e-07 302L-1.32008e-05 20C-1.36837e-05 8.95432 8.95429 -3.91405e-07 20 -8.74228e-07L106.422 -4.65184e-06C112.53 -4.91886e-06 118.299 2.78857 121.832 7.77209C137.353 29.6681 179 94.604 179 161C179 227.396 137.354 292.332 121.832 314.228C118.299 319.211 112.53 322 106.422 322L20 322Z"
              fill="#F4F1EA"
            />
          </svg>
        </div>
        <div className="thumb">
          <img src={product.listImage} alt="img" />
        </div>
        <div className="content">
          <ProductStars />
          <h2 className="title">
            <Link href="/shop-details">{product.name}</Link>
          </h2>
          <p className="text">{product.description}</p>
          <div className="pricing-item">
            <div className="form-clt">
              <div className="form">
                <NiceSelect
                  name={`${product.id}-list-size`}
                  options={sizes}
                />
              </div>
            </div>
            <span className="price">$12.99</span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="food-category-items-4">
      <div className="shape">{cardShape}</div>
      <div className="icon">
        <Link href="/shop-cart" onClick={handleAdd} aria-label={`Add ${product.name} to cart`}>
          <i className="fa-solid fa-plus" />
        </Link>
        <div className="frame">
          <img src="/assets/img/home-4/frame.png" alt="img" />
        </div>
      </div>
      <div className="thumb">
        <img src={product.gridImage} alt="img" />
      </div>
      <div className="content">
        <ProductStars />
        <h2 className="title">
          <Link href="/shop-details">{product.name}</Link>
        </h2>
        <p>{product.description}</p>
        <div className="pricing-item">
          <div className="form-clt">
            <div className="form">
              <NiceSelect name={`${product.id}-grid-size`} options={sizes} />
            </div>
          </div>
          <span className="price">
            ${product.price.toFixed(2).padStart(5, "0")}
          </span>
        </div>
      </div>
    </article>
  );
}
