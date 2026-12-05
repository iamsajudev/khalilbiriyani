import Link from "next/link";

export default function DiscountFoodSection() {
  return (
    <section className="discount-food-section fix section-padding pt-0">
      <div className="container">
        <div className="row g-3">
          <div className="col-xl-8">
            <div
              className="discount-food-banner-1 bg-cover wow fadeInUp"
              data-wow-delay=".3s"
              style={{ backgroundImage: "url('/assets/img/home-1/food-banner-1.jpg')" }}
            >
              <div className="sticker-image">
                <img src="/assets/img/home-1/sticker.png" alt="img" />
              </div>
              <div className="content-box">
                <div className="content">
                  <span>*** FOR LIMITED TIME ONLY ***</span>
                  <h2 className="title">50% Offer</h2>
                </div>
                <Link href="/shop-details" className="theme-btn small-btn">
                  Order Now <i className="fa-solid fa-basket-shopping" />
                </Link>
              </div>
            </div>
            <div className="row g-3">
              <div className="col-lg-6 wow fadeInUp" data-wow-delay=".5s">
                <div
                  className="discount-food-banner-2 bg-cover"
                  style={{ backgroundImage: "url('/assets/img/home-1/food-banner-2.jpg')" }}
                >
                  <div className="content">
                    <span className="sub-text">Today’s</span>
                    <h2>
                      Special <br />
                      <span> Food Menu</span>
                    </h2>
                    <p>This Weekend Only</p>
                  </div>
                  <div className="food-image">
                    <img src="/assets/img/home-1/food-menu2.png" alt="img" />
                    <div className="discount-box">
                      <img src="/assets/img/home-1/discount-box.png" alt="img" />
                      <div className="cont">
                        <p>ONLY</p>
                        <span>$19</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 wow fadeInUp" data-wow-delay=".7s">
                <div className="discount-food-banner-3">
                  <img src="/assets/img/home-1/food-banner-3.jpg" alt="img" />
                  <h2 className="title">
                    Yummy <br /> Delicious Hot <br /> Pizza
                  </h2>
                  <div className="shape1">
                    <img src="/assets/img/home-1/shape1.png" alt="img" />
                  </div>
                  <div className="shape2">
                    <img src="/assets/img/home-1/shape2.png" alt="img" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-4 wow fadeInUp" data-wow-delay=".9s">
            <div
              className="discount-food-banner-4 bg-cover"
              style={{ backgroundImage: "url('/assets/img/home-1/food-banner-4.jpg')" }}
            >
              <div className="content">
                <span className="menu-text">Special Menu</span>
                <h2>Chessey Pizza</h2>
                <h3>CHEF SPECIAL</h3>
                <Link href="/shop-details" className="theme-btn small-btn">
                  Order Now <i className="fa-solid fa-basket-shopping" />
                </Link>
              </div>
              <div className="thumb">
                <img src="/assets/img/home-1/pizza-discount.png" alt="img" />
              </div>
            </div>
          </div>
        </div>
        <div className="dis-shape">
          <img src="/assets/img/home-1/shape-5.png" alt="img" />
        </div>
      </div>
    </section>
  );
}
