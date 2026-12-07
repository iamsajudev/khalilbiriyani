import Link from "next/link";
import {
  catalogProducts,
  formatPrice,
} from "@/components/shop/products";

const featuredProducts = catalogProducts.filter((product) => product.featured);

export default function Index4BestSelling() {
  return (
    <section className="best-selling-food-section section-padding pt-0 fix">
      <div className="container">
        <div className="section-title text-center mb-0">
          <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
            From Our Menu
          </span>
          <h2 className="tx-title sec_title tz-itm-title tz-itm-anim">
            Featured Dishes
          </h2>
          <div className="sec-line mt-3 mb-4">
            <img src="/assets/img/home-1/sec-line.png" alt="" />
          </div>
        </div>
        <div className="row g-4">
          {featuredProducts.map((product, index) => (
            <div
              className="col-lg-6 wow fadeInUp"
              data-wow-delay={`.${(index % 2) + 3}s`}
              key={product.id}
            >
              <article className="best-food-selling-item-4">
                <div className="thumb">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />
                </div>
                <div className="content">
                  <h3 className="title">
                    <Link href="/shop">{product.name}</Link>
                  </h3>
                  <p>{product.description}</p>
                  <span className="price">{formatPrice(product.price)}</span>
                </div>
              </article>
            </div>
          ))}
        </div>
        <div className="offer-button text-center">
          <Link href="/shop" className="theme-btn small-btn">
            Browse Full Menu
            <i className="fa-regular fa-arrow-up-right" />
          </Link>
        </div>
      </div>
    </section>
  );
}
