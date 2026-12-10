"use client";

import Link from "next/link";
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
  const { addToCart } = useShop();

  const handleAdd = () => {
    addToCart(
      { ...product, image: list ? product.listImage : product.gridImage },
      1,
    );
  };

  if (list) {
    return (
      <article className="shop-list-inner flex flex-col md:flex-row items-center bg-white rounded-3xl p-6 mb-6 shadow-sm border border-gray-100 relative overflow-hidden">
        <div className="icon absolute top-4 right-4 z-20">
          <Link
            href="/shop-cart"
            onClick={handleAdd}
            aria-label={`Add ${product.name} to cart`}
            className="flex items-center justify-center w-10 h-10 bg-green-700 text-white rounded-full hover:bg-green-800 transition-colors"
          >
            <i className="fa-solid fa-plus" />
          </Link>
        </div>

        <div className="thumb w-full md:w-1/3 h-[250px] relative shrink-0 flex items-center justify-center">
          <img
            src={product.listImage}
            alt={product.name}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="content flex-1 md:pl-8 mt-4 md:mt-0">
          <h2 className="title text-2xl font-bold text-gray-800 mb-2">
            <Link href={`/shop-details?product=${product.id}`}>{product.name}</Link>
          </h2>
          <p className="text text-gray-500 mb-4 line-clamp-2">{product.description}</p>
          <div className="pricing-item flex items-center justify-between mt-auto">
            <span className="price text-xl font-bold text-[#E64103]">{formatPrice(product.price)}</span>
            <Link href={`/shop-details?product=${product.id}`} className="text-sm font-semibold text-gray-600 hover:text-[#E64103]">
              View Details <i className="fa-regular fa-arrow-right ml-1" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="food-category-items-4 relative flex flex-col bg-white rounded-[30px] shadow-sm border border-gray-100 h-full overflow-hidden group hover:shadow-md transition-shadow">
      {/* Background Shape */}
      <div className="absolute top-0 left-0 w-full z-0">
        {cardShape}
      </div>

      {/* Add to Cart Button */}
      <div className="icon absolute top-5 right-5 z-20">
        <Link
          href="/shop-cart"
          onClick={handleAdd}
          aria-label={`Add ${product.name} to cart`}
          className="flex items-center justify-center w-10 h-10 bg-[#0f8f43] text-white rounded-full hover:bg-[#0c7336] transition-colors shadow-md"
        >
          <i className="fa-solid fa-plus" />
        </Link>
      </div>

      {/* Image Container - এখানে ছবি বড় এবং কন্টেইন করা হয়েছে */}
      <div className="thumb relative z-10 w-[220px] h-[160px] mt-8 mx-auto">
        <img
          src={product.gridImage}
          alt={product.name}
          className="w-full h-full object-contain drop-shadow-md"
        />
      </div>

      {/* Content - ছবির নিচে সুন্দরভাবে বসানো হয়েছে */}
      <div className="content relative z-10 flex flex-col flex-1 text-center px-6 pb-6 mt-4">
        <h2 className="title text-xl font-bold text-gray-900 mb-1">
          <Link href={`/shop-details?product=${product.id}`}>{product.name}</Link>
        </h2>
        <p className="text-sm text-gray-500 mb-6 line-clamp-2">{product.description}</p>

        <div className="pricing-item mt-auto pt-4 border-t border-gray-100 flex items-center justify-center">
          <span className="price text-xl font-bold text-[#0f8f43]">{formatPrice(product.price)}</span>
        </div>
      </div>
    </article>
  );
}