import Link from "next/link";
import { catalogProducts, formatPrice } from "@/components/shop/products";

const featuredProducts = catalogProducts.filter((product) => product.featured);

export default function Index3BestSellers() {
  return (
    <section className="shop-category-section fix section-padding pt-0">
      <div className="lef-shape float-bob-y">
        <img src="/assets/img/home-3/riche-shape.png" alt="" />
      </div>
      <div className="right-shapee float-bob-y">
        <img src="/assets/img/home-3/leaf-8.png" alt="" />
      </div>
      <div className="container">
        <div className="section-title text-center">
          <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
            Menu highlights
          </span>
          <h2 className="tx-title sec_title tz-itm-title tz-itm-anim">
            Traditional favorites
          </h2>
          <div className="sec-line mt-3 mb-4">
            <img src="/assets/img/home-1/sec-line.png" alt="" />
          </div>
        </div>
        <div className="row">
          {featuredProducts.map((product) => (
            <div
              className="col-xxl-3 col-xl-4 col-lg-4 col-md-6"
              key={product.id}
            >
              <article className="shop-category-items style-category">
                <div className="shape-img">
                  <img src="/assets/img/home-1/shape-1.png" alt="" />
                </div>
                <div className="shape">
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
                </div>
                <div className="thumb">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="content">
                  <h3 className="title">
                    <Link href={`/shop-details?product=${product.id}`}>
                      {product.name}
                    </Link>
                  </h3>
                  <p>{product.description}</p>
                  <div className="pricing-item">
                    <span className="price">{formatPrice(product.price)}</span>
                    <Link
                      href={`/shop-details?product=${product.id}`}
                      className="theme-btn small-btn"
                    >
                      View dish <i className="fa-solid fa-arrow-right" />
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
