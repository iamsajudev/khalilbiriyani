"use client";

import Link from "next/link";

export default function PromotionBannersSection() {
  return (
    <section className="shop-banner-section-9s section-padding">
      <style jsx>{`
        .promo-banner-card {
          border-radius: 16px;
          overflow: hidden;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.4s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }

        .promo-banner-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.22);
        }

        .promo-banner-card .thumb {
          position: relative;
          overflow: hidden;
        }

        .promo-banner-card .thumb > img {
          transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1),
            filter 0.5s ease;
          will-change: transform;
        }

        .promo-banner-card:hover .thumb > img {
          transform: scale(1.1);
          filter: brightness(1.06);
        }

        /* Light shimmer sweep effect on hover */
        .promo-banner-card .thumb::after {
          content: "";
          position: absolute;
          top: 0;
          left: -120%;
          width: 70%;
          height: 100%;
          background: linear-gradient(
            115deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.22) 50%,
            rgba(255, 255, 255, 0) 100%
          );
          transform: skewX(-20deg);
          transition: left 0.75s ease;
          pointer-events: none;
          z-index: 2;
        }

        .promo-banner-card:hover .thumb::after {
          left: 140%;
        }

        .promo-banner-card .off-text {
          display: inline-block;
          transition: transform 0.35s ease, letter-spacing 0.35s ease;
        }

        .promo-banner-card:hover .off-text {
          transform: translateX(4px);
          letter-spacing: 0.5px;
        }

        .promo-banner-card h3 {
          transition: transform 0.35s ease;
        }

        .promo-banner-card:hover h3 {
          transform: translateX(4px);
        }

        .promo-banner-card .price img {
          transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .promo-banner-card:hover .price img {
          transform: scale(1.08) rotate(-3deg);
        }

        .promo-cta-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-top: 10px;
          padding: 6px 14px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.18);
          backdrop-filter: blur(4px);
          color: #fff;
          font-size: 13px;
          font-weight: 600;
          opacity: 0.9;
          transform: translateY(4px);
          transition: all 0.35s ease;
        }

        .promo-banner-card:hover .promo-cta-pill {
          opacity: 1;
          transform: translateY(0);
          background: #e65100;
        }

        .promo-cta-pill i {
          transition: transform 0.3s ease;
        }

        .promo-banner-card:hover .promo-cta-pill i {
          transform: translateX(4px);
        }
      `}</style>

      <div className="container container-9">
        <div className="row g-4">
          {/* Banner 1: Biryani */}
          <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".3s">
            <div className="shop-banner-items-9s promo-banner-card position-relative">
              <div className="thumb">
                <img src="/promotion/Kacchi-Biryani.jpeg" alt="Kacchi Biryani" />
                <div className="content">
                  <span className="off-text text-sm md:text-base font-medium">{"10% OFFERS"}</span>
                  <h2 className="food-name text-lg md:text-xl font-normal mt-1">{"Authentic Taste"}</h2>
                  <h3 className="text-2xl md:text-3xl font-bold mt-1 mb-2">{"BIRYANI"}</h3>
                  <p className="text text-sm md:text-base text-gray-200">{"Slow-cooked with premium spices"}</p>
                  <div className="price mt-3">
                    <img src="/assets/img/home-9/price.png" alt="" />
                  </div>
                  <span className="promo-cta-pill">
                    Order Now <i className="fa-regular fa-arrow-right" />
                  </span>
                </div>
              </div>
              <Link
                href="/shop?category=kacchi-biriani"
                className="stretched-link"
                aria-label="Shop Biryani"
              />
            </div>
          </div>

          {/* Banner 2: Kebab / Grill */}
          <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".5s">
            <div className="shop-banner-items-9s style-two promo-banner-card position-relative">
              <div className="thumb">
                <img src="/promotion/kebab.webp" alt="Seekh Kebab" />
                <div className="content">
                  <span className="off-text text-sm md:text-base font-medium">{"25% OFF : FOR ORDER"}</span>
                  <h2 className="food-name text-lg md:text-xl font-normal mt-1">{"Smoky & Juicy"}</h2>
                  <h3 className="text-2xl md:text-3xl font-bold mt-1 mb-2">{"KEBAB"}</h3>
                  <p className="text text-sm md:text-base text-gray-200">{"Charcoal grilled to perfection"}</p>
                  <div className="price mt-3">
                    <img src="/assets/img/home-9/price.png" alt="" />
                  </div>
                  <span className="promo-cta-pill">
                    Order Now <i className="fa-regular fa-arrow-right" />
                  </span>
                </div>
              </div>
              <Link
                href="/shop?category=kebab-grill"
                className="stretched-link"
                aria-label="Shop Kebab"
              />
            </div>
          </div>

          {/* Banner 3: Curry / Tehari */}
          <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".7s">
            <div className="shop-banner-items-9s promo-banner-card position-relative">
              <div className="thumb">
                <img src="/promotion/beff-tehari.jpeg" alt="Beef Tehari" />
                <div className="content">
                  <span className="off-text text-sm md:text-base font-medium">{"35% OFF NOW"}</span>
                  <h2 className="food-name text-lg md:text-xl font-normal mt-1">{"Spicy & Rich"}</h2>
                  <h3 className="text-2xl md:text-3xl font-bold mt-1 mb-2">{"TEHARI"}</h3>
                  <p className="text text-sm md:text-base text-gray-200">{"A festive favorite, ready to serve"}</p>
                  <div className="price mt-3">
                    <img src="/assets/img/home-9/price.png" alt="" />
                  </div>
                  <span className="promo-cta-pill">
                    Order Now <i className="fa-regular fa-arrow-right" />
                  </span>
                </div>
              </div>
              <Link
                href="/shop?category=beef-tehari"
                className="stretched-link"
                aria-label="Shop Beef Tehari"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}