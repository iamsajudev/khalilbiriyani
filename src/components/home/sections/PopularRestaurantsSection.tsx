import Link from "next/link";
import mockData from "@/data/mock-data.json";
import { catalogProducts } from "@/components/shop/products";

const featuredDish = catalogProducts.find((product) => product.featured);

export default function PopularRestaurantsSection() {
  return (
    <section className="popular-shop-section-9 section-padding fix">
      <div className="container">
        <div className="section-title text-center style-9 mb-5">
          <span className="sub-title style-9">
            <span>Featured</span> restaurant
          </span>
          <h2 className="tx-title">
            Meet <span>{mockData.company.name}</span>
          </h2>
          <p className="mt-3">{mockData.company.description}</p>
        </div>
        <div className="row justify-content-center">
          <div className="col-xl-6 col-lg-8">
            <article className="popular-shop-card-items-9">
              <div className="thumb">
                <img
                  src={
                    featuredDish?.image ??
                    "/assets/img/logo/logo-main.svg"
                  }
                  alt={
                    featuredDish
                      ? `${featuredDish.name} from ${mockData.company.name}`
                      : mockData.company.name
                  }
                />
                <span className="popular-tag">
                  {mockData.company.tagline}
                </span>
              </div>
              <div className="content">
                <h3 className="title">{mockData.company.name}</h3>
                <p className="text">{mockData.company.description}</p>
                <div className="price-items">
                  <Link href="/menu" className="theme-btn">
                    Browse menu
                  </Link>
                  <Link
                    href={mockData.company.orderUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="theme-btn"
                  >
                    Order online
                  </Link>
                </div>
              </div>
              <div className="line-1">
                <img src="/assets/img/home-9/line-bottom.png" alt="" />
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
