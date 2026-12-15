"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiRequest, unwrapData } from "@/lib/api";
import ProductCard from "@/components/shop/ProductCard";
import { mapApiProduct, type CatalogProduct } from "@/components/shop/products";

export default function MenuHighlightsSection() {
  const [products, setProducts] = useState<CatalogProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    void apiRequest<unknown>("products?per_page=8&include=variants")
      .then((payload) => {
        if (cancelled) return;
        const rows = unwrapData<unknown[]>(payload);
        setProducts(
          Array.isArray(rows) ? rows.map((row) => mapApiProduct(row)) : [],
        );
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

  const featuredProducts = products.filter((product) => product.featured);
  const visibleProducts = (featuredProducts.length ? featuredProducts : products).slice(0, 10);

  return (
    <section className="menu-highlight-section section-padding bg-[#F9F8F6] relative overflow-hidden">
      <div className="absolute top-10 left-10 opacity-20 hidden lg:block">
        <img src="/assets/img/home-9/menu-shape-01.png" alt="" className="w-32" />
      </div>
      <div className="absolute bottom-10 right-10 opacity-20 hidden lg:block">
        <img src="/assets/img/home-9/menu-shape-02.png" alt="" className="w-40" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-14">
          <span className="text-[#E64103] font-bold tracking-widest uppercase text-sm mb-3 block">
            Storefront menu
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
            Featured products
          </h2>
        </div>

        {error && <p role="alert" className="text-center">{error}</p>}
        {loading ? (
          <p className="text-center">Loading products...</p>
        ) : visibleProducts.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-center">
            {error || "No published products are available in the storefront."}
          </p>
        )}

        <div className="text-center mt-12">
          <Link
            href="/menu"
            className="inline-flex items-center gap-3 !bg-transparent border-2 border-[#E64103] !text-[#E64103] px-8 py-3.5 rounded-full font-bold hover:!bg-[#E64103] hover:!text-white transition-all duration-300"
          >
            View Full Menu <i className="fa-solid fa-arrow-right" />
          </Link>
        </div>
      </div>
    </section>
  );
}
