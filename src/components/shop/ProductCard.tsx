"use client";

import Link from "next/link";
import { useState } from "react";
import { useShop } from "./ShopProvider";
import { formatPrice, type CatalogProduct } from "./products";

const cardShape = (
  <svg
    width="292"
    height="162"
    viewBox="0 0 292 162"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="absolute top-0 left-0 w-full h-auto pointer-events-none z-0"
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
  // useShop থেকে toggleWishlist এবং isWishlisted নিয়ে আসা হলো
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const [quantity, setQuantity] = useState(1);

  const handleAdd = (amount = 1) => {
    addToCart(
      { ...product, image: list ? product.listImage : product.gridImage },
      amount,
    );
  };

  const wishlisted = isWishlisted(product.id);

  if (list) {
    return (
      <article className="group flex flex-col md:flex-row bg-white border border-gray-200 hover:border-gray-300 transition-colors mb-6 overflow-hidden rounded-xl">
        {/* Left Side: Image Container */}
        <div className="relative w-full md:w-[320px] min-h-[300px] shrink-0 bg-[#F7F7F7] flex items-center justify-center overflow-hidden">
          <img
            src={product.listImage || product.gridImage}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          />

          {/* Quick View / Wishlist Hover Overlay */}
          <div className="absolute bottom-0 left-0 w-full bg-black/80 text-white flex divide-x divide-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <Link
              href={`/shop-details?product=${product.id}`}
              className="flex-1 py-3 text-white flex items-center justify-center gap-2 text-sm font-medium hover:bg-black/90 transition-colors"
            >
              <i className="fa-regular fa-eye" /> Quick View
            </Link>
            <button
              onClick={() => toggleWishlist(product)}
              className={`flex-1 py-3 text-white flex items-center justify-center gap-2 text-sm font-medium hover:bg-black/90 transition-colors ${wishlisted ? "text-red-500" : ""
                }`}
              aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            >
              <i className={`${wishlisted ? "fa-solid" : "fa-regular"} fa-heart`} />
              {wishlisted ? "Wishlisted" : "Wishlist"}
            </button>
          </div>
        </div>

        {/* Right Side: Product Details */}
        <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start">
              <h2 className="text-2xl font-bold text-gray-800 mb-2 uppercase tracking-wide">
                <Link href={`/shop-details?product=${product.id}`} className="hover:text-[#E64103] transition-colors">
                  {product.name}
                </Link>
              </h2>
              <div className="text-xl font-semibold text-gray-700">
                {formatPrice(product.price)}
              </div>
            </div>

            <div className="flex items-center gap-4 text-sm mb-2 pb-6 border-b border-gray-100">
              <div className="text-gray-600">
                Availability:{" "}
                <span className={product.available ? "text-green-500 font-semibold" : "text-red-500 font-semibold"}>
                  {product.available ? "In stock" : "Out of stock"}
                </span>
              </div>
            </div>

            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              {product.description}
            </p>
          </div>

          {/* Action Area */}
          <div className="flex flex-wrap items-center gap-4 mt-2">
            {/* Quantity Selector */}
            <div className="flex items-center border border-gray-300 rounded-md h-12 w-32 bg-white">
              <button
                type="button"
                aria-label={`Decrease ${product.name} quantity`}
                className="w-10 h-full flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors"
                onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              >
                -
              </button>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(event) => setQuantity(Math.max(1, Number(event.target.value) || 1))}
                aria-label={`${product.name} quantity`}
                className="w-full h-full text-center text-black font-semibold outline-none border-none bg-transparent"
              />
              <button
                type="button"
                aria-label={`Increase ${product.name} quantity`}
                className="w-10 h-full flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors"
                onClick={() => setQuantity((current) => current + 1)}
              >
                +
              </button>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={() => handleAdd(quantity)}
              disabled={!product.available}
              className="btn btn-danger h-12 px-8 flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider transition-colors"
              style={{ backgroundColor: "#E64103", borderColor: "#E64103" }}
            >
              <i className="fa-solid fa-plus" /> Add to Cart
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="food-category-items-4 relative flex flex-col bg-white rounded-[30px] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 h-full overflow-hidden group hover:shadow-[0_12px_40px_-8px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300">
      <div className="absolute top-0 left-0 w-full z-0">
        {cardShape}
      </div>

      {/* Add to Cart Button */}
      <div className="absolute top-5 right-5 z-20 flex flex-col gap-2">
        {/* Wishlist Button for Grid View */}
        <button
          onClick={() => toggleWishlist(product)}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={`flex items-center justify-center w-10 h-10 rounded-full shadow-md transition-all duration-300 active:scale-90 ${wishlisted
              ? "bg-red-50 text-red-500"
              : "bg-white text-gray-400 hover:text-red-500"
            }`}
        >
          <i className={`${wishlisted ? "fa-solid" : "fa-regular"} fa-heart text-sm`} />
        </button>

        {/* Add to Cart Button */}
        <button
          onClick={() => handleAdd()}
          disabled={!product.available}
          aria-label={`Add ${product.name} to cart`}
          className="flex items-center justify-center w-10 h-10 bg-[#0f8f43] text-white rounded-full hover:bg-[#0c7336] hover:shadow-lg hover:shadow-[#0f8f43]/40 transition-all duration-300 active:scale-90"
        >
          <i className="fa-solid fa-plus text-sm" />
        </button>
      </div>

      <div className="thumb relative z-10 w-[220px] h-[160px] mt-8 mx-auto">
        <img
          src={product.gridImage}
          alt={product.name}
          className="w-full h-full object-contain drop-shadow-xl group-hover:scale-110 group-hover:rotate-2 transition-transform duration-500 ease-out"
        />
      </div>

      <div className="content relative z-10 flex flex-col flex-1 text-center px-6 pb-6 mt-4">
        <h2 className="title text-xl font-bold text-gray-900 mb-2 group-hover:text-[#E64103] transition-colors">
          <Link href={`/shop-details?product=${product.id}`}>{product.name}</Link>
        </h2>
        <p className="text-sm text-gray-500 mb-6 line-clamp-2">{product.description}</p>

        <div className="pricing-item mt-auto pt-4 border-t border-gray-100 flex items-center justify-center">
          <span className="price text-2xl font-extrabold text-[#0f8f43]">{formatPrice(product.price)}</span>
        </div>
      </div>
    </article>
  );
}