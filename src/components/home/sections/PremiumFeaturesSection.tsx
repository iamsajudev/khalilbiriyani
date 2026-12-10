import Link from "next/link";

export default function PremiumFeaturesSection() {
  return (
    <section
      className="premium-section-9 section-padding fix bg-cover"
      style={{ backgroundImage: "url('/assets/img/home-9/prmuim-bg.jpg')" }}
    >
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
                  <span>{"Fresh Premium Burgers,"}</span>
                  {"Delivered Fast"}
                </span>
                <h2 className="tx-title text-white sec_title tz-itm-title tz-itm-anim">
                  {"Fresh, Juicy & Made To Order"}
                </h2>
              </div>
              <p className="premium-text wow fadeInUp" data-wow-delay=".3s">
                {"Explore our delicious selection of handcrafted burgers made with premium ingredients, fresh vegetables."}
              </p>
              <div className="btn-area wow fadeInUp" data-wow-delay=".5s">
                <Link href="/shop" className="theme-btn">
                  {"Instant Order Now"}
                  <i className="fa-light fa-arrow-up-right" />
                </Link>{" "}
                <Link href="/shop" className="theme-btn style-2">
                  {"Browsed Others Food’s"}
                  <i className="fa-light fa-arrow-up-right" />
                </Link>
              </div>
              <div className="premium-icon-area wow fadeInUp" data-wow-delay=".7s">
                <div className="icon-items">
                  <div className="icon">
                    <img src="/assets/img/home-9/prmuim-icon-1.png" alt="" />
                  </div>
                  <div className="content">
                    <h3 className="title">{"6.5K "}<span>{"+"}</span></h3>
                    <p>{"Total Orders"}</p>
                  </div>
                </div>
                <div className="line" />
                <div className="icon-items">
                  <div className="icon">
                    <img src="/assets/img/home-9/prmuim-icon-2.png" alt="" />
                  </div>
                  <div className="content">
                    <h3 className="title">{"25K "}<span>{"+"}</span></h3>
                    <p>{"Customer Trust Us"}</p>
                  </div>
                </div>
                <div className="line" />
                <div className="icon-items">
                  <div className="icon">
                    <img src="/assets/img/home-9/prmuim-icon-3.png" alt="" />
                  </div>
                  <div className="content">
                    <h3 className="title">{"4.5/5"}</h3>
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
