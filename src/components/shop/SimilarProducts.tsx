import ProductCard from "./ProductCard";
import { catalogProducts } from "./products";

export default function SimilarProducts() {
  return (
    <section className="best-food-menu-two fix section-padding pt-0">
      <div className="shape">
        <img src="/assets/img/home-2/shape8.png" alt="img" />
      </div>
      <div className="container">
        <div className="section-title text-center">
          <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
            Similar Products
          </span>
          <h2 className="tx-title sec_title tz-itm-title tz-itm-anim">
            Your Can Choose This Products
          </h2>
          <div className="sec-line mt-3">
            <img src="/assets/img/home-1/sec-line.png" alt="img" />
          </div>
        </div>
        <div className="row">
          {catalogProducts.slice(0, 4).map((product, index) => (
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
