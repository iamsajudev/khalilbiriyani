"use client";

import { useEffect, useState } from "react";
import { apiRequest, unwrapData } from "@/lib/api";
import ProductCard from "./ProductCard";
import { mapApiProduct, type CatalogProduct } from "./products";

export default function SimilarProducts() {
  const [products, setProducts] = useState<CatalogProduct[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    void apiRequest<unknown>("products?per_page=8&include=variants")
      .then((payload) => {
        if (cancelled) return;
        const rows = unwrapData<unknown[]>(payload);
        setProducts(Array.isArray(rows) ? rows.map((row) => mapApiProduct(row)) : []);
      })
      .catch((apiError: unknown) => {
        if (!cancelled) {
          setError(
            apiError instanceof Error
              ? apiError.message
              : "Could not load similar products.",
          );
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!products.length) {
    return error ? <p role="alert" className="container py-3">{error}</p> : null;
  }

  return (
    <section className="best-food-menu-two fix section-padding pt-0">
      <div className="shape">
        <img src="/assets/img/home-2/shape8.png" alt="" />
      </div>
      <div className="container">
        <div className="section-title text-center">
          <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
            Similar Products
          </span>
          <h2 className="tx-title sec_title tz-itm-title tz-itm-anim">
            You Can Choose These Products
          </h2>
        </div>
        <div className="row">
          {products.slice(0, 4).map((product, index) => (
            <div
              className="col-xxl-3 col-xl-4 col-lg-4 col-md-6 wow fadeInUp"
              data-wow-delay={`.${(index + 1) * 2}s`}
              key={product.id}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
