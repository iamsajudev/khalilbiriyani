"use client";

import Link from "next/link";

export default function PremiumFeaturesSection() {
  return (
    <section
      className="premium-section-9 section-padding fix position-relative"
      style={{
        backgroundColor: "#070707",
      }}
    >
      <style jsx>{`
        .premium-section-9 {
          overflow: hidden;
        }

        /* Smooth subtle motion on the background without breaking layout */
        .premium-bg-layer {
          position: absolute;
          inset: 0;
          background-image: url("/premium-cta.jpeg");
          background-repeat: no-repeat;
          background-position: right center;
          background-size: cover;
          z-index: 0;
          pointer-events: none;
          animation: premiumBgDrift 14s ease-in-out infinite alternate;
          will-change: transform;
        }

        @keyframes premiumBgDrift {
          0% {
            transform: scale(1) translate3d(0, 0, 0);
          }
          100% {
            transform: scale(1.04) translate3d(-8px, -4px, 0);
          }
        }

        .premium-section-9 .container {
          position: relative;
          z-index: 2;
        }

        .premium-section-9 .top-shape,
        .premium-section-9 .bottom-shape {
          z-index: 3;
          pointer-events: none;
        }

        /* Button hover & arrow animation */
        .premium-section-9 :global(.theme-btn) {
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.3s ease, background-color 0.3s ease;
        }

        .premium-section-9 :global(.theme-btn:hover) {
          transform: translateY(-3px);
          box-shadow: 0 10px 24px rgba(230, 81, 0, 0.35);
        }

        .premium-section-9 :global(.theme-btn i) {
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .premium-section-9 :global(.theme-btn:hover i) {
          transform: translate(3px, -3px);
        }

        /* Stats items hover animation */
        .premium-stat-card {
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .premium-stat-card:hover {
          transform: translateY(-4px);
        }

        .premium-stat-card .icon img {
          transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .premium-stat-card:hover .icon img {
          transform: scale(1.12) rotate(-4deg);
        }
      `}</style>

      <div className="premium-bg-layer" />

      <div className="top-shape">
        <img src="/assets/img/home-9/t1.png" alt="" />
      </div>
      <div className="bottom-shape">
        <img src="/assets/img/home-9/b2.png" alt="" />
      </div>

      <div className="container">
        <div className="row g-4">
          <div className="col-xxl-6 col-xl-7">
            <div className="premium-left-content-9">
              <div className="section-title mb-0 style-9">
                <span className="sub-title text-white style-9 tz-sub-tilte tz-sub-anim tx-subTitle">
                  <span>{"Authentic Flavors,"}</span>
                  {"Delivered Fast"}
                </span>
                <h2 className="tx-title text-white sec_title tz-itm-title tz-itm-anim">
                  {"Rich, Aromatic & Cooked To Perfection"}
                </h2>
              </div>
              <p className="premium-text wow fadeInUp" data-wow-delay=".3s">
                {
                  "Experience the true taste of traditional Bangladeshi cuisine. Made with premium spices, tender meat, and authentic recipes passed down through generations."
                }
              </p>
              <div className="btn-area wow fadeInUp" data-wow-delay=".5s">
                <Link href="/shop" className="theme-btn">
                  {"Order Now"}
                  <i className="fa-light fa-arrow-up-right" />
                </Link>{" "}
                <Link href="/menu" className="theme-btn style-2">
                  {"Explore Menu"}
                  <i className="fa-light fa-arrow-up-right" />
                </Link>
              </div>
              <div className="premium-icon-area wow fadeInUp" data-wow-delay=".7s">
                <div className="icon-items premium-stat-card">
                  <div className="icon">
                    <img src="/assets/img/home-9/prmuim-icon-1.png" alt="" />
                  </div>
                  <div className="content">
                    <h3 className="title">
                      {"10K "}
                      <span>{"+"}</span>
                    </h3>
                    <p>{"Total Orders"}</p>
                  </div>
                </div>
                <div className="line" />
                <div className="icon-items premium-stat-card">
                  <div className="icon">
                    <img src="/assets/img/home-9/prmuim-icon-2.png" alt="" />
                  </div>
                  <div className="content">
                    <h3 className="title">
                      {"50K "}
                      <span>{"+"}</span>
                    </h3>
                    <p>{"Happy Customers"}</p>
                  </div>
                </div>
                <div className="line" />
                <div className="icon-items premium-stat-card">
                  <div className="icon">
                    <img src="/assets/img/home-9/prmuim-icon-3.png" alt="" />
                  </div>
                  <div className="content">
                    <h3 className="title">{"4.8/5"}</h3>
                    <p>{"10.5K Reviews"}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}