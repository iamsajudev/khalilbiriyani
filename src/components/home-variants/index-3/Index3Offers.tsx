import Link from "next/link";
import mockData from "@/data/mock-data.json";
import { catalogProducts, formatPrice } from "@/components/shop/products";

const featuredDish = catalogProducts[0];

export default function Index3Offers() {
  return (
    <section className="food-offer-section-3 sec-bg fix">
      <div className="container">
        <div className="food-offer-wrapper-3">
          <div className="row g-4">
            <div className="col-xl-4 col-lg-4 col-md-6">
              <div
                className="food-offer-banner bg-cover"
                style={{
                  backgroundImage: "url('/assets/img/home-3/special-bg.jpg')",
                }}
              >
                <div className="special-thumb">
                  <img src={featuredDish.image} alt={featuredDish.name} />
                </div>
                <a
                  href={mockData.company.orderUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="theme-btn small-btn"
                >
                  Order online
                  <i className="fa-solid fa-arrow-right" />
                </a>
                <div className="food-img">
                  <img src="/assets/img/home-3/rice.png" alt="" />
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-4 col-md-6">
              <div
                className="food-offer-banner bg-cover"
                style={{
                  backgroundImage: "url('/assets/img/home-3/special-bg-2.jpg')",
                }}
              >
                <div className="info-items">
                  <p>Ask us about catering</p>
                  <a
                    href={`tel:${mockData.company.phone}`}
                    className="number"
                  >
                    {mockData.company.phoneDisplay}
                  </a>
                </div>
                <div className="food-img style-2">
                  <img src={catalogProducts[8]?.image} alt="Tandoori chicken" />
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-lg-4 col-md-6">
              <div
                className="food-offer-banner bg-cover"
                style={{
                  backgroundImage: "url('/assets/img/home-3/special-bg-3.jpg')",
                }}
              >
                <div className="shape">
                  <img src="/assets/img/home-3/leaf-8.png" alt="" />
                </div>
                <div className="info-cont">
                  <h2>{featuredDish.name}</h2>
                  <p>Authentic Bangladeshi flavor</p>
                  <h3>{formatPrice(featuredDish.price)}</h3>
                </div>
                <Link
                  href={`/shop-details?product=${featuredDish.id}`}
                  className="theme-btn small-btn"
                >
                  View dish
                  <i className="fa-solid fa-arrow-right" />
                </Link>
                <div className="food-img style-2">
                  <img src={featuredDish.image} alt={featuredDish.name} />
                </div>
              </div>
            </div>
            <div className="col-xl-12">
              <div
                className="hot-pizza-image hero-ptb image-distortion p-relative z-index-1"
                style={{ backgroundImage: "url(/assets/img/home-3/food-bg-2.jpg)" }}
              >
                <div className="food-content">
                  <h2 className="tx-title sec_title tz-itm-title tz-itm-anim">
                    Catering for your
                    <br />
                    <span>next gathering</span>
                  </h2>
                  <a
                    href={mockData.company.cateringUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="circle-box"
                    aria-label="View official catering information"
                  >
                    <span>
                      <img src="/assets/img/home-3/icon/09.svg" alt="" />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
